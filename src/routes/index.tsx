import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/site/hero";
import { QuoteForm } from "@/components/site/quote-form";
import {
  About,
  FAQ_ITEMS,
  Faq,
  FinalCta,
  Process,
  Projects,
  Segments,
  Services,
} from "@/components/site/sections";
import { WHATSAPP_NUMBER } from "@/lib/site";

const TITLE = "Menezes Studio — Sua loja vendendo pelo celular";
const DESCRIPTION =
  "Criamos landing pages, line pages, sites e lojas digitais para negócios locais venderem mais pelo celular. Solicite um orçamento pelo WhatsApp.";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      name: "Menezes Studio",
      description: DESCRIPTION,
      telephone: `+${WHATSAPP_NUMBER}`,
      areaServed: "BR",
      knowsLanguage: "pt-BR",
      makesOffer: [
        "Landing pages",
        "Line pages",
        "Sites institucionais",
        "Páginas comerciais",
        "Soluções digitais personalizadas",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

// No og:image here: the hero image is a bundled asset with a relative URL, so
// hosting supplies the social preview image.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(STRUCTURED_DATA) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Process />
      <Projects />
      <Segments />
      <Faq />
      <QuoteForm />
      <FinalCta />
    </>
  );
}
