import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo, WhatsAppButton } from "@/components/site/brand";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Início", hash: "inicio" },
  { label: "Sobre", hash: "sobre" },
  { label: "Serviços", hash: "servicos" },
  { label: "Como funciona", hash: "como-funciona" },
  { label: "Projetos", hash: "projetos" },
  { label: "FAQ", hash: "faq" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled ? "border-border bg-background/90 backdrop-blur-md" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-20">
        <Link to="/" hash="inicio" aria-label="Menezes Studio — início" className="shrink-0">
          <Logo priority />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              className="text-sm text-foreground/80 underline-offset-8 transition-colors hover:text-gold hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton variant="outline-gold" size="default" className="hidden sm:inline-flex">
            Fale no WhatsApp
          </WhatsAppButton>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Abrir menu"
              className="inline-flex size-11 items-center justify-center rounded-md border border-border text-gold lg:hidden"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined}
              className="w-[86vw] max-w-sm border-border bg-background p-8">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Menu" className="mt-10 flex flex-col">
                {NAV.map((item) => (
                  <SheetClose asChild key={item.hash}>
                    <Link
                      to="/"
                      hash={item.hash}
                      className="border-b border-border py-4 font-display text-2xl text-foreground transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <WhatsAppButton className="mt-8 w-full">Solicitar orçamento</WhatsAppButton>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
