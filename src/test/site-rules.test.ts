import { describe, expect, it } from "vitest";

import { buildQuoteMessage, quoteSchema } from "@/lib/quote";
import { securityHeaders } from "@/lib/security-headers";
import { whatsappUrl } from "@/lib/site";

describe("WhatsApp de orçamento", () => {
  it("abre o número (13) 98210-1635 com a mensagem codificada", () => {
    const url = new URL(whatsappUrl("Olá, quero um orçamento & mais"));
    expect(url.origin + url.pathname).toBe("https://wa.me/5513982101635");
    expect(url.searchParams.get("text")).toBe("Olá, quero um orçamento & mais");
  });
});

describe("formulário de orçamento", () => {
  const valid = {
    name: "  Ana   Souza ",
    business: "Loja de calçados",
    service: "Landing page",
    message: "",
    website: "",
  };

  it("aceita dados válidos e limpa espaços", () => {
    const result = quoteSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.name).toBe("Ana Souza");
    expect(buildQuoteMessage(result.data)).toContain("Serviço de interesse: Landing page");
    expect(buildQuoteMessage(result.data)).not.toContain("Mensagem:");
  });

  it("recusa nome vazio, serviço desconhecido e mensagem longa demais", () => {
    expect(quoteSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, service: "Outro" }).success).toBe(false);
    expect(quoteSchema.safeParse({ ...valid, message: "a".repeat(501) }).success).toBe(false);
  });

  it("bloqueia envios de robôs que preenchem o campo oculto", () => {
    expect(quoteSchema.safeParse({ ...valid, website: "http://spam.example" }).success).toBe(false);
  });
});

describe("cabeçalhos de segurança", () => {
  it("no site público bloqueia incorporação em outros sites e aplica CSP e HSTS", () => {
    const headers = securityHeaders("menezesstudio.com.br", "https:");
    expect(headers["X-Frame-Options"]).toBe("DENY");
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(headers["Content-Security-Policy"]).toContain("object-src 'none'");
    expect(headers["Strict-Transport-Security"]).toContain("max-age=31536000");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
  });

  it("nas prévias do editor mantém a página incorporável", () => {
    const headers = securityHeaders(
      "id-preview--799dcefd-94a8-4c4a-b363-0ebaa6a18506.lovable.app",
      "https:",
    );
    expect(headers["X-Frame-Options"]).toBeUndefined();
    expect(headers["Content-Security-Policy"]).toBeUndefined();
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
  });

  it("um endereço publicado em lovable.app conta como site público", () => {
    expect(securityHeaders("menezes-studio.lovable.app", "https:")["X-Frame-Options"]).toBe("DENY");
  });
});
