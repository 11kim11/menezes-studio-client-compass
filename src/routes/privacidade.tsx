import { createFileRoute, Link } from "@tanstack/react-router";

import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

const TITLE = "Política de privacidade — Menezes Studio";
const DESCRIPTION =
  "Como a Menezes Studio trata as informações de quem visita o site e pede um orçamento pelo WhatsApp.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "1. Quais informações este site coleta",
    body: [
      "Este site não tem cadastro, área de login nem banco de dados de visitantes. Não usamos cookies de publicidade nem ferramentas de rastreamento de terceiros.",
      "No formulário de orçamento você informa seu nome, o seu negócio, o serviço de interesse e, se quiser, uma mensagem. Esses dados não são enviados nem guardados pelo site: eles servem apenas para montar, no seu próprio aparelho, o texto da mensagem que você decide enviar pelo WhatsApp.",
    ],
  },
  {
    title: "2. Contato pelo WhatsApp",
    body: [
      "Ao tocar em um botão de WhatsApp, você é levado ao aplicativo ou ao site do WhatsApp, um serviço de terceiros que tem os seus próprios termos e a sua própria política de privacidade.",
      "As informações que você nos enviar na conversa (como nome, telefone e detalhes do seu negócio) são usadas somente para atender o seu pedido, preparar o orçamento e, se fecharmos o projeto, executar o serviço.",
    ],
  },
  {
    title: "3. Com quem compartilhamos",
    body: [
      "Não vendemos nem cedemos seus dados. Só compartilhamos informações quando isso é necessário para entregar o serviço contratado (por exemplo, para registrar um domínio em seu nome) ou quando a lei exigir.",
    ],
  },
  {
    title: "4. Seus direitos (LGPD)",
    body: [
      "De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir a confirmação, o acesso, a correção ou a exclusão dos dados pessoais que tivermos sobre você, além de retirar o seu consentimento a qualquer momento.",
    ],
  },
  {
    title: "5. Dados técnicos de acesso",
    body: [
      "Como em qualquer site, o serviço de hospedagem pode registrar dados técnicos de acesso (como endereço IP, data e hora) para manter o site funcionando e seguro.",
    ],
  },
  {
    title: "6. Alterações nesta política",
    body: [
      "Esta política pode ser atualizada sempre que o site mudar. A versão em vigor é sempre a publicada nesta página.",
    ],
  },
];

function PrivacyPage() {
  return (
    <article className="bg-background">
      <div className="mx-auto max-w-3xl px-5 pt-36 pb-24 sm:px-8">
        <p className="eyebrow before:hidden">Privacidade</p>
        <h1 className="mt-5 font-display text-5xl leading-none font-semibold uppercase sm:text-6xl">
          Política de privacidade
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          Explicamos aqui, de forma direta, o que acontece com as suas informações quando você
          visita o site da Menezes Studio ou pede um orçamento.
        </p>

        <div className="mt-14 space-y-12">
          {SECTIONS.map((section) => (
            <section key={section.title} className="border-t border-border pt-8">
              <h2 className="font-display text-3xl font-semibold">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <section className="border-t border-border pt-8">
            <h2 className="font-display text-3xl font-semibold">7. Fale com a gente</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Para tirar dúvidas ou fazer qualquer pedido sobre os seus dados, chame a Menezes
              Studio pelo WhatsApp{" "}
              <a
                href={whatsappUrl("Olá! Tenho uma dúvida sobre a política de privacidade do site.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground underline underline-offset-4"
              >
                {WHATSAPP_DISPLAY}
              </a>
              .
            </p>
          </section>
        </div>

        <Link
          to="/"
          className="mt-14 inline-flex text-sm font-semibold underline underline-offset-8"
        >
          ← Voltar ao início
        </Link>
      </div>
    </article>
  );
}
