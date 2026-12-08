import { adminLanguageCookie, defaultAdminLanguage } from "@/cms/admin-language";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const preference = request.cookies.get(adminLanguageCookie)?.value;
  if (preference === "de" || preference === "ru") return NextResponse.next();

  // Payload checks the browser language before its fallback. Start in German until a choice is saved.
  const headers = new Headers(request.headers);
  headers.set("Accept-Language", defaultAdminLanguage);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/pages/:path*",
    "/api/news/:path*",
    "/api/media/:path*",
    "/api/users/:path*",
  ],
};
