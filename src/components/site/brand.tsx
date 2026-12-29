import type { ComponentProps, ReactNode } from "react";

import emblem from "@/assets/menezes-emblem.webp.asset.json";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/site";

export function Logo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src={emblem.url}
        alt=""
        width={48}
        height={48}
        className="size-11 shrink-0 object-contain sm:size-12"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.14em] sm:text-2xl">
          MENEZES
        </span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.52em] text-gold-text">
          STUDIO
        </span>
      </span>
    </span>
  );
}

export function WhatsAppIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.67c2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24Zm-3.52 4.4c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.07-.1-.23-.16-.48-.29-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42l-.45-.01Z" />
    </svg>
  );
}

type WhatsAppButtonProps = Omit<ButtonProps, "asChild"> & {
  message?: string;
  children: ReactNode;
};

/** A real link to the studio's WhatsApp, styled as a button. */
export function WhatsAppButton({
  message,
  children,
  variant = "gold",
  size = "xl",
  className,
  ...props
}: WhatsAppButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className} {...props}>
      <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {children}
      </a>
    </Button>
  );
}
