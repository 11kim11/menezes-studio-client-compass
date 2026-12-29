import { Link } from "@tanstack/react-router";

import { Logo, WhatsAppIcon } from "@/components/site/brand";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-emerald-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Estúdio digital que cria páginas e lojas online para negócios locais venderem pelo
            celular.
          </p>
        </div>

        <nav aria-label="Rodapé" className="flex flex-col gap-3 text-sm">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">Navegação</p>
          <Link to="/" hash="servicos" className="text-foreground/80 hover:text-gold">
            Serviços
          </Link>
          <Link to="/" hash="como-funciona" className="text-foreground/80 hover:text-gold">
            Como funciona
          </Link>
          <Link to="/" hash="projetos" className="text-foreground/80 hover:text-gold">
            Projetos
          </Link>
          <Link to="/" hash="faq" className="text-foreground/80 hover:text-gold">
            Perguntas frequentes
          </Link>
          <Link to="/privacidade" className="text-foreground/80 hover:text-gold">
            Política de privacidade
          </Link>
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">Contato</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-foreground/80 hover:text-gold"
          >
            <WhatsAppIcon className="size-4" />
            {WHATSAPP_DISPLAY}
          </a>
          <p className="text-muted-foreground">Atendimento pelo WhatsApp.</p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} Menezes Studio. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
