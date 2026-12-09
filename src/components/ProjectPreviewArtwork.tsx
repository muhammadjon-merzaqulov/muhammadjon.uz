"use client";

import React from "react";
import Image from "next/image";

interface ProjectPreviewArtworkProps {
  projectId: string;
  title: string;
  imageUrl?: string;
}

export function ProjectPreviewArtwork({
  projectId,
  title,
  imageUrl,
}: ProjectPreviewArtworkProps) {
  if (imageUrl) {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 520px"
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 select-none"
    >
      {/* 1. MUCTR Official 4-Language Portal & HEMIS-FaceID ETL */}
      {projectId === "muctr-portal" ? (
        <>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-emerald)]" />
              <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                https://muctr.uz
              </span>
            </div>
            <div className="flex gap-1 font-mono text-[10px]">
              {["UZ", "RU", "EN", "DE"].map((l, i) => (
                <span
                  key={l}
                  className={`rounded px-1.5 py-0.5 font-bold ${
                    i === 0
                      ? "badge-emerald"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                  }`}
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Auth & Upload
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-accent-emerald">
                2FA + TLS 1.3
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Corporate Mail
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-accent-sapphire">
                HEMIS → FaceID
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Timetable
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-[var(--text-primary)]">
                Excel → Web
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
            <span>Django · PostgreSQL · Docker · Nginx</span>
            <span className="text-accent-emerald">● HEMIS–FaceID Sync</span>
          </div>
        </>
      ) : null}

      {/* 1b. Self-Hosted Corporate Mail & Domain Security (mail.muctr.uz) */}
      {projectId === "mail-muctr" ? (
        <>
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-amber)]" />
              <span className="font-mono text-[11px] font-semibold text-[var(--text-primary)]">
                https://mail.muctr.uz
              </span>
            </div>
            <span className="badge-emerald rounded px-1.5 py-0.5 font-mono text-[10px] font-bold">
              SPF · DKIM · DMARC
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Domain DNS
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-accent-sapphire">
                muctr.uz TLS
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Hardening
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-accent-emerald">
                2FA + Guard
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2">
              <div className="font-mono text-[10px] text-[var(--text-muted)]">
                Recovery
              </div>
              <div className="mt-1 font-mono text-xs font-bold text-[var(--text-primary)]">
                Auto pg_dump
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
            <span>SMTP/IMAP · Rate-Limit · MIME Check</span>
            <span className="text-accent-emerald">● 2FA & Backups Active</span>
          </div>
        </>
      ) : null}

      {/* 2. HEMIS - FaceID Biometric Turnstile ETL */}
      {projectId === "hemis-faceid-etl" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              biometric_sync_pipeline.py
            </span>
            <span className="badge-emerald rounded px-1.5 py-0.5 font-bold">
              0 Schema Drift
            </span>
          </div>
          <div className="my-auto flex items-center justify-between gap-1.5">
            <div className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2 text-center">
              <div className="font-mono text-[10px] text-accent-amber">
                SOURCE
              </div>
              <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                HEMIS + Excel
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-accent-sapphire">
              ⇄
            </span>
            <div className="flex-1 rounded-lg border border-[var(--accent-sapphire-border)] bg-[var(--accent-sapphire-soft)] p-2 text-center">
              <div className="font-mono text-[10px] text-accent-sapphire">
                PYTHON ETL
              </div>
              <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                Unicode/ID Diff
              </div>
            </div>
            <span className="font-mono text-xs font-bold text-accent-emerald">
              →
            </span>
            <div className="flex-1 rounded-lg border border-[var(--accent-emerald-border)] bg-[var(--accent-emerald-soft)] p-2 text-center">
              <div className="font-mono text-[10px] text-accent-emerald">
                TERMINALS
              </div>
              <div className="font-mono text-xs font-bold text-[var(--text-primary)]">
                FaceID Gates
              </div>
            </div>
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
            <span>Cyrillic/Latin Normalization</span>
            <span>Idempotent Upsert</span>
          </div>
        </>
      ) : null}

      {/* 3. AttendAI Cloud Face Recognition */}
      {projectId === "attendai" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="badge-sapphire rounded px-2 py-0.5 font-bold">
              ArcFace 512-D · Celery
            </span>
            <span className="font-bold text-accent-emerald">
              3.55s Warm-Start
            </span>
          </div>
          <div className="my-auto grid grid-cols-12 items-center gap-2.5">
            <div className="col-span-5 flex h-18 items-center justify-center rounded-lg border border-dashed border-[var(--accent-emerald-border)] bg-[var(--bg-card)] p-2">
              <div className="text-center font-mono">
                <div className="text-[10px] text-[var(--text-muted)]">
                  COSINE DIST
                </div>
                <div className="text-sm font-extrabold text-accent-emerald">
                  0.24 ≤ 0.40
                </div>
                <div className="text-[9.5px] text-[var(--text-secondary)]">
                  MATCH VERIFIED
                </div>
              </div>
            </div>
            <div className="col-span-7 space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 font-mono text-[10.5px]">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Live Session PIN</span>
                <span className="font-bold text-accent-sapphire">482 · 910</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Azure VM Free RAM</span>
                <span className="font-bold text-[var(--text-primary)]">
                  ~1.1 GiB
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Peak Burst</span>
                <span className="font-bold text-[var(--text-primary)]">
                  ~780 KiB
                </span>
              </div>
            </div>
          </div>
        </>
      ) : null}

      {/* 4. Sentiment Domain Shift IMDb -> Tweets */}
      {projectId === "sentiment-domain-shift" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              IMDb (35K) → TweetEval (3-Class)
            </span>
            <span className="badge-emerald rounded px-1.5 py-0.5 font-bold">
              +65.1% F1 Gain
            </span>
          </div>
          <div className="my-auto space-y-1.5 font-mono text-[10.5px]">
            {[
              { label: "Zero-Shot TF-IDF", val: "0.435", w: "44%", cls: "bg-[var(--border-strong)]" },
              { label: "Neutral-Band SVM", val: "0.611", w: "66%", cls: "bg-[var(--accent-sapphire)]" },
              { label: "K-Shot RoBERTa", val: "0.718", w: "88%", cls: "bg-[var(--accent-emerald)]" },
            ].map((bar) => (
              <div key={bar.label} className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 truncate text-[var(--text-secondary)]">
                  {bar.label}
                </span>
                <div className="col-span-5 h-2 overflow-hidden rounded-full bg-[var(--bg-card)]">
                  <div className={`h-full rounded-full ${bar.cls}`} style={{ width: bar.w }} />
                </div>
                <span className="col-span-2 text-right font-bold text-[var(--text-primary)]">
                  {bar.val}
                </span>
              </div>
            ))}
          </div>
          <div className="font-mono text-[10px] text-[var(--text-muted)]">
            Seed=42 · 1,740 Balanced Test + 9,283 Adaptation Pool
          </div>
        </>
      ) : null}

      {/* 5. Applied Analytical Models (1M Rows LightGBM) */}
      {projectId === "applied-models" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              9-Stage Pipeline · 1,000,000 Rows
            </span>
            <span className="badge-sapphire rounded px-1.5 py-0.5 font-bold">
              R² = 0.6666
            </span>
          </div>
          <div className="my-auto grid grid-cols-2 gap-2 font-mono text-[10.5px]">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5">
              <div className="text-[10px] text-[var(--text-muted)]">
                SUPERVISED TRACK
              </div>
              <div className="mt-0.5 font-bold text-accent-emerald">
                LightGBM GBDT
              </div>
              <div className="mt-1 text-[10px] text-[var(--text-secondary)]">
                Health Score Regression
              </div>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5">
              <div className="text-[10px] text-[var(--text-muted)]">
                UNSUPERVISED TRACK
              </div>
              <div className="mt-0.5 font-bold text-accent-sapphire">
                PCA + Clustering
              </div>
              <div className="mt-1 text-[10px] text-[var(--text-secondary)]">
                Gen Z Behavioral Cohorts
              </div>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[var(--text-muted)]">
            Executed Notebooks + Peer Technical PDF Report
          </div>
        </>
      ) : null}

      {/* 6. PostgreSQL 16 Star Schema Data Warehouse */}
      {projectId === "postgres-dwh-sql" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              zarafshon_bank_dw.sql
            </span>
            <span className="badge-emerald rounded px-1.5 py-0.5 font-bold">
              PostgreSQL 16
            </span>
          </div>
          <div className="my-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 font-mono text-[10.5px]">
            <div className="text-accent-sapphire">
              EXPLAIN ANALYZE SELECT ... FROM fact_transactions
            </div>
            <div className="mt-1 text-[var(--text-secondary)]">
              → Index Scan using idx_fact_date_cust (50,000 rows)
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-[var(--text-muted)]">
              <span>SCD Type 1 &amp; Type 2 History</span>
              <span className="font-bold text-accent-emerald">Kimball Star</span>
            </div>
          </div>
          <div className="font-mono text-[10px] text-[var(--text-muted)]">
            Paired with Truck_SQL_EDA_Project Window Analytics
          </div>
        </>
      ) : null}

      {/* 7. Power BI Executive Sales Dashboard */}
      {projectId === "powerbi-showcase" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              powerbi.muhammadjon.uz
            </span>
            <span className="badge-amber rounded px-1.5 py-0.5 font-bold">
              4 ★ BI Suite
            </span>
          </div>
          <div className="my-auto flex items-end justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5">
            <div className="space-y-0.5 font-mono">
              <div className="text-[10px] text-[var(--text-muted)]">
                DAX TIME INTELLIGENCE
              </div>
              <div className="text-sm font-extrabold text-[var(--text-primary)]">
                YoY Margin +18.4%
              </div>
              <div className="text-[10px] text-accent-emerald">
                Power Query + Pandas Cleaned
              </div>
            </div>
            <div className="flex items-end gap-1.5">
              {[38, 52, 46, 68, 84].map((h, idx) => (
                <span
                  key={idx}
                  style={{ height: `${Math.round(h * 0.52)}px` }}
                  className={`w-3 rounded-t ${
                    idx === 4
                      ? "bg-[var(--accent-emerald)]"
                      : idx >= 2
                        ? "bg-[var(--accent-sapphire)]"
                        : "bg-[var(--border-strong)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </>
      ) : null}

      {/* 8. Containerized Multi-Service CRM */}
      {projectId === "cloud-crm-docker" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              docker compose ps
            </span>
            <span className="badge-sapphire rounded px-1.5 py-0.5 font-bold">
              python:3.12-slim
            </span>
          </div>
          <div className="my-auto space-y-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 font-mono text-[10.5px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-primary)]">crm-web (Django 5)</span>
              <span className="text-accent-emerald">● Up :8000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-primary)]">crm-db (Postgres 14)</span>
              <span className="text-accent-emerald">● Up :5432</span>
            </div>
            <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
              <span>Volume: postgres_data</span>
              <span className="font-semibold text-accent-sapphire">Persistent</span>
            </div>
          </div>
        </>
      ) : null}

      {/* 9. Live Interactive AI/ML Sandbox */}
      {projectId === "live-ai-ml-lab" ? (
        <>
          <div className="flex items-center justify-between font-mono text-[10.5px]">
            <span className="font-bold text-[var(--text-primary)]">
              demo.muhammadjon.uz
            </span>
            <span className="badge-emerald rounded px-1.5 py-0.5 font-bold">
              &lt; 50ms Edge
            </span>
          </div>
          <div className="my-auto grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            {[
              { name: "Loan Logit", m: "96.90% Acc" },
              { name: "AI Salary OLS", m: "R² 68.72%" },
              { name: "Rain Forecast", m: "93.20% Acc" },
              { name: "Tweet RoBERTa", m: "0.718 F1" },
            ].map((sim) => (
              <div
                key={sim.name}
                className="flex items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-1.5"
              >
                <span className="font-semibold text-[var(--text-primary)]">
                  {sim.name}
                </span>
                <span className="text-accent-emerald">{sim.m}</span>
              </div>
            ))}
          </div>
          <div className="font-mono text-[10px] text-[var(--text-muted)]">
            Real StandardScaler &amp; Logit/OLS Weights from REPORT.md
          </div>
        </>
      ) : null}
    </div>
  );
}
