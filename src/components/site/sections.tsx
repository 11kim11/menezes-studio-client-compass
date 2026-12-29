import {
  ArrowRight,
  Briefcase,
  Check,
  Code2,
  Footprints,
  Gem,
  Layers,
  Link2,
  MessageCircle,
  Monitor,
  Rocket,
  Search,
  Shirt,
  ShoppingCart,
  Sparkles,
  Store,
  Laptop,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import beleza from "@/assets/demo-beleza.webp.asset.json";
import decor from "@/assets/demo-decor.webp.asset.json";
import moda from "@/assets/demo-moda.webp.asset.json";
import { WhatsAppButton } from "@/components/site/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("reveal max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className={cn("eyebrow", align === "left" && "before:hidden")}>{eyebrow}</p>
      <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold text-balance uppercase sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ About */

const STORE_BENEFITS = [
  {
    title: "Aberta 24 horas",
    text: "Seu cliente conhece os produtos e chama você no momento em que decide comprar.",
  },
  {
    title: "Feita para o celular",
    text: "É no celular que seu cliente está. A página carrega rápido e é fácil de usar com uma mão.",
  },
  {
    title: "Mais confiança",
    text: "Uma página profissional mostra que o seu negócio é sério e organizado.",
  },
];

export function About() {
  return (
    <section id="sobre" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow before:hidden">Quem somos</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.02] font-semibold uppercase sm:text-6xl">
              Menezes Studio
              <span className="mt-1 block text-gold-text">
                Mais que sites, resultados reais.
              </span>
            </h2>
          </div>
          <div className="reveal border-border lg:border-l lg:pl-14">
            <p className="text-lg leading-relaxed sm:text-xl">
              Somos um estúdio digital especializado em criar páginas e lojas online para negócios
              locais. Unimos design estratégico, boa experiência de uso e foco em conversão para
              transformar a sua presença digital em mais clientes, pedidos e vendas.
            </p>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Você cuida do seu negócio. A gente cuida para que ele seja encontrado, entendido e
              escolhido por quem está com o celular na mão.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {STORE_BENEFITS.map((item, index) => (
            <li key={item.title} className="reveal bg-background p-8 lg:p-10">
              <span className="font-display text-3xl text-gold-text italic">0{index + 1}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Services */

const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Laptop,
    title: "Landing pages",
    text: "Páginas estratégicas para promover um produto, serviço ou oferta e levar o visitante até o pedido.",
  },
  {
    icon: Link2,
    title: "Line pages",
    text: "Uma página objetiva com seus principais links, produtos e contatos — ideal para a bio das redes sociais.",
  },
  {
    icon: Monitor,
    title: "Sites institucionais",
    text: "Apresente sua marca, seus serviços e seus diferenciais com credibilidade.",
  },
  {
    icon: ShoppingCart,
    title: "Páginas comerciais",
    text: "Páginas de venda completas, com apresentação, benefícios e chamada para o pedido.",
  },
  {
    icon: Layers,
    title: "Soluções digitais personalizadas",
    text: "Projetos sob medida para o que o seu negócio precisa resolver agora.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative bg-emerald-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Nossos serviços"
          title={
            <>
              Soluções digitais para o <span className="text-gold-gradient">seu negócio crescer</span>
            </>
          }
          description="Páginas, sites e lojas digitais sob medida, com design profissional e foco em conversão."
        />

        <ul className="mt-16 border-t border-border">
          {SERVICES.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="reveal group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 gap-y-2 border-b border-border py-8 transition-colors hover:bg-card/60 sm:px-4 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.3fr)_auto] md:items-center md:gap-x-10"
            >
              <span className="font-display text-2xl text-gold/70 italic">0{index + 1}</span>
              <h3 className="min-w-0 font-display text-3xl font-semibold sm:text-4xl">{title}</h3>
              <p className="col-start-2 leading-relaxed text-muted-foreground md:col-start-3">
                {text}
              </p>
              <Icon
                className="hidden size-9 shrink-0 text-gold transition-transform duration-500 group-hover:-translate-y-1 md:block"
                strokeWidth={1.25}
              />
            </li>
          ))}
        </ul>

        <div className="reveal mt-12 flex justify-center">
          <WhatsAppButton
            className="w-full px-4 text-sm sm:w-auto sm:px-7 sm:text-base"
            message="Olá! Vim pelo site da Menezes Studio e quero saber qual serviço combina com o meu negócio."
          >
            Quero saber qual é o ideal para mim
            <ArrowRight />
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Process */

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageCircle,
    title: "Primeiro contato",
    text: "Você fala com a gente pelo WhatsApp e conta sobre o seu negócio.",
  },
  {
    icon: Search,
    title: "Entendimento do negócio",
    text: "Alinhamos seus objetivos, seu público e o que a página precisa entregar.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento",
    text: "Criamos seu site ou loja com design profissional, estratégia e foco em vendas.",
  },
  {
    icon: Check,
    title: "Aprovação",
    text: "Você confere o resultado, pede ajustes se precisar e aprova a versão final.",
  },
  {
    icon: Rocket,
    title: "Publicação",
    text: "Colocamos sua página no ar, pronta para atrair clientes e gerar pedidos.",
  },
];

export function Process() {
  return (
    <section id="como-funciona" className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Como funciona"
          title="Um processo simples, claro e eficiente"
          description="Do primeiro contato à sua página no ar, cuidamos de tudo para você."
        />

        <ol className="relative mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
          <span
            aria-hidden="true"
            className="draw-line absolute top-0 bottom-0 left-7 w-px bg-gold-text/50 lg:top-7 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-px lg:w-auto"
          />
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="reveal relative grid grid-cols-[auto_minmax(0,1fr)] gap-5 lg:block lg:text-center"
            >
              <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-card text-gold ring-8 ring-background lg:mx-auto">
                <Icon className="size-6" strokeWidth={1.5} />
              </span>
              <div className="min-w-0 lg:mt-6">
                <h3 className="font-display text-2xl leading-tight font-semibold">
                  <span className="text-gold-text">{index + 1}.</span> {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Projects */

const DEMOS = [
  {
    segment: "Moda",
    store: "Moda Urbana",
    headline: "Nova Coleção",
    sub: "Estilo, conforto e atitude para o seu dia a dia.",
    cta: "Ver coleção",
    image: moda,
    alt: "Demonstração de loja de moda: mulher de óculos escuros e casaco caramelo",
    textSide: "right" as const,
    tone: "dark" as const,
  },
  {
    segment: "Beleza",
    store: "Beleza Essencial",
    headline: "Cuidados que realçam a sua beleza",
    sub: "Produtos selecionados para a sua rotina.",
    cta: "Comprar agora",
    image: beleza,
    alt: "Demonstração de loja de beleza: frascos de cosméticos em tons rosados com folha verde",
    textSide: "left" as const,
    tone: "light" as const,
  },
  {
    segment: "Casa e decoração",
    store: "Casa & Decor",
    headline: "Decoração com estilo para o seu lar",
    sub: "Peças que deixam a casa mais aconchegante.",
    cta: "Ver produtos",
    image: decor,
    alt: "Demonstração de loja de decoração: abajur aceso ao lado de uma poltrona",
    textSide: "left" as const,
    tone: "dark" as const,
  },
];

export function Projects() {
  return (
    <section id="projetos" className="relative overflow-hidden bg-emerald-ink">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Projetos"
          title="Exemplos de páginas e lojas que criamos"
          description="Demonstrações de estilo para diferentes segmentos. São modelos ilustrativos, não lojas de clientes."
        />

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {DEMOS.map((demo) => (
            <li key={demo.store} className="reveal group">
              <figure>
                <div className="reveal-clip overflow-hidden rounded-lg border border-gold/40 bg-emerald-deep shadow-[var(--shadow-deep)] transition-transform duration-700 group-hover:-translate-y-2">
                  <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
                    <span className="size-1.5 rounded-full bg-gold/70" />
                    <span className="size-1.5 rounded-full bg-gold/40" />
                    <span className="size-1.5 rounded-full bg-gold/20" />
                    <span className="ml-2 text-[0.65rem] tracking-[0.18em] text-ivory/70 uppercase">
                      {demo.store}
                    </span>
                  </div>
                  <div className="relative aspect-[4/3]">
                    <img
                      src={demo.image.url}
                      alt={demo.alt}
                      width={960}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 flex w-[56%] flex-col justify-center px-5",
                        demo.textSide === "left" ? "left-0" : "right-0",
                        demo.tone === "dark" ? "text-ivory" : "text-emerald-deep",
                      )}
                    >
                      <p className="font-display text-2xl leading-[1.05] font-semibold lg:text-[1.7rem]">
                        {demo.headline}
                      </p>
                      <p className="mt-2 text-[0.68rem] leading-snug opacity-80">{demo.sub}</p>
                      <span className="mt-3 inline-flex w-fit rounded-full bg-gold-gradient px-3 py-1 text-[0.65rem] font-semibold text-emerald-ink">
                        {demo.cta} →
                      </span>
                    </div>
                  </div>
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-b border-border pb-3">
                  <span className="font-display text-2xl">{demo.segment}</span>
                  <span className="text-[0.65rem] tracking-[0.22em] text-gold uppercase">
                    Demonstração
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Segments */

const SEGMENTS: { icon: LucideIcon; label: string }[] = [
  { icon: Shirt, label: "Moda" },
  { icon: Sparkles, label: "Beleza" },
  { icon: Gem, label: "Acessórios" },
  { icon: Footprints, label: "Calçados" },
  { icon: Store, label: "Comércio local" },
  { icon: Briefcase, label: "Pequenos negócios" },
];

export function Segments() {
  return (
    <section id="segmentos" className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[auto_1fr] lg:gap-16">
        <h2 className="reveal font-display text-4xl leading-none font-semibold uppercase lg:border-r lg:border-border lg:pr-16">
          Segmentos
          <span className="block text-gold-text">atendidos</span>
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {SEGMENTS.map(({ icon: Icon, label }) => (
            <li key={label} className="reveal flex flex-col items-center gap-3 text-center">
              <Icon className="size-9 text-gold-text" strokeWidth={1.25} />
              <span className="text-sm font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------- FAQ */

export const FAQ_ITEMS = [
  {
    question: "Preciso ter um domínio (ex.: www.minhaloja.com.br)?",
    answer:
      "Não precisa ter um para começar a conversa. Se você já tem um domínio, usamos o seu. Se ainda não tem, explicamos as opções e orientamos o registro no seu nome durante o orçamento.",
  },
  {
    question: "E a hospedagem, como funciona?",
    answer:
      "Sua página precisa ficar hospedada para estar no ar. No orçamento mostramos como a hospedagem será feita e qual é o custo, para você saber de tudo antes de fechar.",
  },
  {
    question: "Vocês fazem a manutenção da página?",
    answer:
      "Sim, podemos cuidar de ajustes e atualizações depois da publicação. As condições de manutenção são combinadas com você no orçamento.",
  },
  {
    question: "Qual é o prazo de entrega?",
    answer:
      "O prazo depende do tipo de página e do material que você já tem (fotos, textos, logotipo). Informamos o prazo junto com o orçamento, antes de começar.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "As formas e condições de pagamento são apresentadas no orçamento e combinadas com você pelo WhatsApp, antes do início do projeto.",
  },
  {
    question: "Como minha loja ou página vai funcionar na prática?",
    answer:
      "Seu cliente abre a página pelo celular, conhece seus produtos ou serviços e, com um toque, chama você no WhatsApp para fechar o pedido. Você atende e vende do jeito que já está acostumado.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-emerald-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="Perguntas frequentes"
            title="Tire suas dúvidas"
            description="Não achou o que procurava? Fale com a gente — respondemos pelo WhatsApp."
          />
          <WhatsAppButton
            variant="outline-gold"
            size="lg"
            className="reveal mt-8 h-12"
            message="Olá! Vim pelo site da Menezes Studio e tenho uma dúvida."
          >
            Tirar uma dúvida
          </WhatsAppButton>
        </div>

        <Accordion type="single" collapsible className="reveal border-t border-border">
          {FAQ_ITEMS.map((item) => (
            <AccordionItem key={item.question} value={item.question} className="border-border">
              <AccordionTrigger className="gap-6 py-6 text-left font-display text-xl font-semibold hover:no-underline sm:text-2xl [&>svg]:size-5 [&>svg]:text-gold-text">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Final CTA */

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-emerald-ink">
      <div
        aria-hidden="true"
        className="ring-drift absolute top-1/2 left-1/2 -z-10 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/25"
      />
      <div
        aria-hidden="true"
        style={{ "--delay": "-4.5s" } as CSSProperties}
        className="ring-drift absolute top-1/2 left-1/2 -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15"
      />
      <div className="reveal mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-36">
        <p className="eyebrow">Vamos começar</p>
        <h2 className="mt-6 font-display text-5xl leading-[0.98] font-semibold text-balance uppercase sm:text-7xl">
          Vamos colocar o <span className="text-gold-gradient">seu negócio</span> na internet?
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-foreground/80 sm:text-lg">
          Solicite um orçamento sem compromisso e descubra como transformar seu produto ou serviço
          em vendas com uma página profissional da Menezes Studio.
        </p>
        <WhatsAppButton className="mt-10 w-full px-4 text-sm sm:w-auto sm:px-7 sm:text-base">
          Solicitar orçamento no WhatsApp
          <ArrowRight />
        </WhatsAppButton>
      </div>
    </section>
  );
}
