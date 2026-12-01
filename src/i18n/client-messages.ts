import { getMessages } from "next-intl/server";
import type { Locale } from "./routing";

/**
 * Namespaces read by Client Components; everything else stays on the server.
 * Page-specific client strings are passed as props instead of added here.
 */
export async function getClientMessages(locale: Locale) {
  const { Common, Header, LocaleSwitcher, HomeInteractive } = await getMessages({ locale });
  return { Common, Header, LocaleSwitcher, HomeInteractive };
}
