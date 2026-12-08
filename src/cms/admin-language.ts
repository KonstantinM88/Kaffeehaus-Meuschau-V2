export const defaultAdminLanguage = "de";
export const adminLanguageCookie = "payload-lng";
export type AdminLanguage = "de" | "ru";

export function getAdminLanguage(value?: string): AdminLanguage {
  return value === "ru" ? "ru" : defaultAdminLanguage;
}
