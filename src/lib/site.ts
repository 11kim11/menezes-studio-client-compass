// Client-safe business constants and WhatsApp helpers.

export const SITE_NAME = "Menezes Studio";
export const SITE_TAGLINE = "Sua loja vendendo pelo celular";

/** WhatsApp number in international format, digits only (55 + DDD + number). */
export const WHATSAPP_NUMBER = "5513982101635";
export const WHATSAPP_DISPLAY = "(13) 98210-1635";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da Menezes Studio e gostaria de solicitar um orçamento.";

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SERVICES = [
  "Landing page",
  "Line page",
  "Site institucional",
  "Página comercial",
  "Solução personalizada",
  "Ainda não sei",
] as const;
