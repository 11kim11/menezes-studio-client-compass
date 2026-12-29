import { ArrowRight } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { WhatsAppIcon } from "@/components/site/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { buildQuoteMessage, quoteSchema, type QuoteInput } from "@/lib/quote";
import { SERVICES, whatsappUrl } from "@/lib/site";

type Errors = Partial<Record<keyof QuoteInput, string>>;

const EMPTY: QuoteInput = { name: "", business: "", service: "", message: "", website: "" };

export function QuoteForm() {
  const [values, setValues] = useState<QuoteInput>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const update = (field: keyof QuoteInput, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = quoteSchema.safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !(field in next)) {
          next[field as keyof QuoteInput] = issue.message;
        }
      }
      setErrors(next);
      setSentUrl(null);
      return;
    }
    const url = whatsappUrl(buildQuoteMessage(result.data));
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="orcamento" className="relative bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div className="reveal">
          <p className="eyebrow before:hidden">Orçamento</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.05] font-semibold uppercase sm:text-5xl">
            Conte sobre o seu negócio e{" "}
            <span className="text-gold-gradient">receba um orçamento</span>
          </h2>
          <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground sm:text-lg">
            Preencha os campos e continue a conversa direto no WhatsApp, com a mensagem já pronta.
          </p>
          <p className="mt-8 max-w-lg border-l border-gold/60 pl-5 text-sm leading-relaxed text-muted-foreground">
            Nada do que você escreve aqui fica guardado no site: os dados são usados apenas para
            montar a mensagem que você envia pelo seu próprio WhatsApp.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="reveal border border-border bg-card/60 p-6 sm:p-10"
        >
          <div className="grid gap-6">
            <Field id="quote-name" label="Seu nome" error={errors.name}>
              <Input
                id="quote-name"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "quote-name-error" : undefined}
                className="h-12 text-base"
              />
            </Field>

            <Field id="quote-business" label="Seu negócio" error={errors.business}>
              <Input
                id="quote-business"
                name="business"
                placeholder="Ex.: loja de roupas femininas"
                maxLength={80}
                value={values.business}
                onChange={(event) => update("business", event.target.value)}
                aria-invalid={errors.business ? true : undefined}
                aria-describedby={errors.business ? "quote-business-error" : undefined}
                className="h-12 text-base"
              />
            </Field>

            <Field id="quote-service" label="O que você precisa" error={errors.service}>
              <Select value={values.service} onValueChange={(value) => update("service", value)}>
                <SelectTrigger
                  id="quote-service"
                  aria-invalid={errors.service ? true : undefined}
                  aria-describedby={errors.service ? "quote-service-error" : undefined}
                  className="h-12 w-full text-base"
                >
                  <SelectValue placeholder="Escolha uma opção" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICES.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field id="quote-message" label="Mensagem (opcional)" error={errors.message}>
              <Textarea
                id="quote-message"
                name="message"
                rows={4}
                maxLength={500}
                value={values.message}
                onChange={(event) => update("message", event.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "quote-message-error" : undefined}
                className="text-base"
              />
            </Field>

            {/* Honeypot: hidden from people, tempting for bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label htmlFor="quote-website">Não preencha este campo</label>
              <input
                id="quote-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => update("website", event.target.value)}
              />
            </div>

            <Button type="submit" variant="gold" size="xl" className="w-full">
              <WhatsAppIcon />
              Enviar pelo WhatsApp
              <ArrowRight />
            </Button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
              {sentUrl ? (
                <>
                  Abrimos o WhatsApp em uma nova aba.{" "}
                  <a
                    href={sentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-gold underline underline-offset-4"
                  >
                    Não abriu? Toque aqui.
                  </a>
                </>
              ) : null}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
