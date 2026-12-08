import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase();
  const { pathname } = req.nextUrl;

  if (host.startsWith("demo.") && pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = "/lab";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon.ico|icon.png|apple-icon.png|opengraph-image|sitemap.xml|robots.txt).*)",
  ],
};
