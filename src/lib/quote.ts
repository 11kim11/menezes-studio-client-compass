import { z } from "zod";

import { SERVICES } from "./site";

// Collapses whitespace and strips control characters so the text that goes
// into the WhatsApp message is plain, single-purpose user input.
function clean(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]+/g, " ")
    .trim();
}

export const quoteSchema = z.object({
  name: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(2, "Informe seu nome.")
        .max(80, "O nome pode ter no máximo 80 caracteres."),
    ),
  business: z
    .string()
    .transform(clean)
    .pipe(
      z
        .string()
        .min(2, "Conte qual é o seu negócio.")
        .max(80, "Use no máximo 80 caracteres."),
    ),
  service: z
    .string()
    .refine((value) => (SERVICES as readonly string[]).includes(value), "Escolha um serviço."),
  message: z
    .string()
    .transform(clean)
    .pipe(z.string().max(500, "A mensagem pode ter no máximo 500 caracteres.")),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(0, "Envio bloqueado."),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

export function buildQuoteMessage(data: QuoteData): string {
  const lines = [
    "Olá! Vim pelo site da Menezes Studio e gostaria de um orçamento.",
    "",
    `Nome: ${data.name}`,
    `Negócio: ${data.business}`,
    `Serviço de interesse: ${data.service}`,
  ];
  if (data.message) lines.push(`Mensagem: ${data.message}`);
  return lines.join("\n");
}
