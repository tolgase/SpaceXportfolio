import { WHATSAPP_NUMBER } from "@/constants";

/**
 * Builds a wa.me deep link that opens a chat with a prefilled, URL-encoded
 * message. Returns `undefined` when no WhatsApp number is configured, so
 * call sites can simply skip rendering the link (matching how each of them
 * previously guarded on `WHATSAPP_NUMBER` before building this URL by hand).
 */
export function getWhatsAppHref(message: string): string | undefined {
  if (!WHATSAPP_NUMBER) {
    return undefined;
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
