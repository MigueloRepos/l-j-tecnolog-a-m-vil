/**
 * WhatsApp configuration — the single place to set the business number.
 *
 * Replace the value below with digits only: country code + number,
 * no "+" sign, no spaces, no dashes. Example format: "5215512345678".
 */
export const WHATSAPP_NUMBER = "REPLACE_WITH_COUNTRY_CODE_AND_NUMBER";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola L&J, me gustaría recibir asesoría sobre sus productos.";

/** True when WHATSAPP_NUMBER holds a valid digits-only international number. */
export function isWhatsAppConfigured(number: string = WHATSAPP_NUMBER): boolean {
  return /^\d{8,15}$/.test(number);
}

/**
 * Builds a wa.me link with a URL-encoded message. While the number is not
 * configured, it falls back to wa.me/?text=… so no number is ever invented.
 */
export function buildWhatsAppLink(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  number: string = WHATSAPP_NUMBER,
): string {
  const text = encodeURIComponent(message);
  return isWhatsAppConfigured(number)
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export function productEnquiryMessage(productName: string): string {
  return `Hola L&J, me interesa el ${productName}. ¿Podrían confirmarme disponibilidad, precio y opciones de envío a mi país?`;
}

export function categoryEnquiryMessage(category: string): string {
  return `Hola L&J, quiero información sobre ${category}. ¿Qué opciones tienen disponibles?`;
}
