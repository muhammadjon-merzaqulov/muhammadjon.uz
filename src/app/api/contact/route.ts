import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

const ipBuckets = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    return xff.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000)
    );
    ipBuckets.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipBuckets.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot trap: silently succeed before consuming rate-limit quota or API calls
  const honeypot = String(body.company_website ?? "").trim();
  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true, delivery: "honeypot" });
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const subject = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (
    name.length < 2 ||
    name.length > 100 ||
    !EMAIL_REGEX.test(email) ||
    email.length > 160 ||
    subject.length < 3 ||
    subject.length > 160 ||
    message.length < 10 ||
    message.length > 3000
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed. Please check name, email, subject, and message.",
      },
      { status: 400 }
    );
  }

  const tgToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const tgChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();

  const hasTelegram = Boolean(tgToken && tgChatId);
  const hasResend = Boolean(resendKey);

  if (!hasTelegram && !hasResend) {
    return NextResponse.json({
      ok: true,
      delivery: "mailto-fallback",
    });
  }

  const tasks: Promise<boolean>[] = [];

  if (hasTelegram && tgToken && tgChatId) {
    const tgText = [
      `<b>New Message from muhammadjon.uz</b>`,
      `<b>From:</b> ${escapeHtml(name)} (${escapeHtml(email)})`,
      `<b>Subject:</b> ${escapeHtml(subject)}`,
      ``,
      escapeHtml(message),
    ].join("\n");

    tasks.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: tgText,
          parse_mode: "HTML",
        }),
      }).then((r) => r.ok)
    );
  }

  if (hasResend && resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.primaryEmail;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <portfolio@muhammadjon.uz>";

    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[muhammadjon.uz] ${subject}`,
          html: `
            <h2>New Portfolio Inquiry — muhammadjon.uz</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr />
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
          `,
        }),
      }).then((r) => r.ok)
    );
  }

  const results = await Promise.allSettled(tasks);
  const anySucceeded = results.some(
    (res) => res.status === "fulfilled" && res.value === true
  );

  if (!anySucceeded) {
    return NextResponse.json(
      { ok: false, error: "Upstream notification channels failed." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, delivery: "live" });
}
