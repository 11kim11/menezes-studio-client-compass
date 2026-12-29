import type { CSSProperties } from "react";
import { ArrowRight, BarChart3, ShoppingCart, Target } from "lucide-react";

import backdrop from "@/assets/hero-backdrop.webp.asset.json";
import { WhatsAppButton } from "@/components/site/brand";
import { PhoneShowcase } from "@/components/site/phone-showcase";

const BENEFITS = [
  { icon: BarChart3, label: "Mais visibilidade" },
  { icon: ShoppingCart, label: "Mais vendas" },
  { icon: Target, label: "Presença digital profissional" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-emerald-ink">
      <img
        src={backdrop.url}
        alt=""
        width={1600}
        height={900}
        fetchPriority="high"
        className="absolute inset-0 -z-20 size-full object-cover object-[78%_100%] opacity-70 lg:opacity-100"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-emerald-ink/80 via-emerald-ink/40 to-background lg:bg-linear-to-r lg:from-emerald-ink lg:via-emerald-ink/70 lg:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pt-32 pb-24 sm:px-8 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pt-36 lg:pb-28">
        <div className="max-w-2xl min-w-0">
          <p className="hero-in eyebrow before:hidden max-sm:after:hidden">Estúdio digital para negócios locais</p>
          <h1
            className="hero-in mt-6 font-display text-[clamp(2.6rem,11.5vw,5.5rem)] leading-[0.95] font-semibold tracking-tight uppercase"
            style={{ "--delay": "0.1s" } as CSSProperties}
          >
            Sua loja
            <span className="block text-gold-gradient">vendendo</span>
            pelo celular
          </h1>
          <p
            className="hero-in mt-7 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg"
            style={{ "--delay": "0.25s" } as CSSProperties}
          >
            Criamos páginas e lojas digitais para negócios locais venderem mais: um site moderno,
            rápido e pronto para atrair clientes direto pelo celular.
          </p>
          <div
            className="hero-in mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            style={{ "--delay": "0.4s" } as CSSProperties}
          >
            <WhatsAppButton className="w-full px-4 text-sm sm:w-auto sm:px-7 sm:text-base">
              Solicitar orçamento no WhatsApp
              <ArrowRight />
            </WhatsAppButton>
            <a
              href="#servicos"
              className="text-center text-sm font-medium text-foreground/80 underline decoration-gold/60 underline-offset-8 transition-colors hover:text-gold"
            >
              Ver o que fazemos
            </a>
          </div>

          <ul
            className="hero-in mt-12 grid max-w-lg grid-cols-3 divide-x divide-border border-t border-border pt-6"
            style={{ "--delay": "0.55s" } as CSSProperties}
          >
            {BENEFITS.map(({ icon: Icon, label }) => (
              <li key={label} className="px-3 first:pl-0 last:pr-0 sm:px-5">
                <Icon className="size-6 text-gold" strokeWidth={1.5} />
                <span className="mt-2 block text-xs leading-snug font-medium text-foreground/90 sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex min-w-0 justify-center pb-10 lg:justify-end lg:pr-16">
          <PhoneShowcase />
        </div>
      </div>
    </section>
  );
}
