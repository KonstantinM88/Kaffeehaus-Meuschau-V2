import "server-only";
import { adminLanguageCookie, getAdminLanguage } from "@/cms/admin-language";
import { cookies, headers } from "next/headers";
import { cache } from "react";

export const getEditorialSession = cache(async () => {
  if (!process.env.DATABASE_URL) return null;
  const requestCookies = await cookies();
  if (!requestCookies.has("payload-token")) return null;

  const [{ getPayload }, { default: config }] = await Promise.all([
    import("payload"),
    import("@payload-config"),
  ]);
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  const language = getAdminLanguage(requestCookies.get(adminLanguageCookie)?.value);
  return user?.collection === "users" ? { payload, user, language } : null;
});
