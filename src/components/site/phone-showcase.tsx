import { BarChart3, Check, Gem, Menu, ShoppingBag, ShoppingCart, Wallet } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";

import emblem from "@/assets/menezes-emblem.webp.asset.json";
import bag from "@/assets/store-bag.webp.asset.json";

/**
 * Hero smartphone: entrance, slow float, pointer tilt and scroll-driven
 * perspective, all on transform/opacity. Purely illustrative (aria-hidden).
 */
export function PhoneShowcase() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    let tiltX = 0;
    let tiltY = 0;
    let scroll = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      el.style.setProperty("--scroll", scroll.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onPointer = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      tiltY = x * 14;
      tiltX = -y * 10;
      schedule();
    };
    const onScroll = () => {
      scroll = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
      schedule();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={stage}
      aria-hidden="true"
      className="phone-stage relative mx-auto w-[15.5rem] select-none sm:w-[17.5rem] lg:w-[19.5rem]"
    >
      <div className="phone-enter">
        <div className="phone-float">
          <div className="phone-tilt relative">
            {/* Device */}
            <div className="phone-frame">
              <div className="relative overflow-hidden rounded-[2.75rem] bg-emerald-ink p-[7px]">
                <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.3rem] bg-emerald-deep">
                  <StoreScreen />
                  {/* glass reflection */}
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-ivory/15 via-transparent to-transparent" />
                </div>
                <div className="absolute top-3.5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-emerald-ink" />
              </div>
            </div>

            {/* Floating elements */}
            <div
              className="chip-float absolute -top-[5%] -left-[17%] sm:top-[13%] sm:-left-[34%] flex items-center gap-3 rounded-lg border border-gold/50 bg-emerald-ink/85 py-2.5 pr-4 pl-3 shadow-gold backdrop-blur-sm"
              style={{ "--z": "70px", "--delay": "0.4s" } as CSSProperties}
            >
              <span className="relative flex size-9 items-center justify-center rounded-md bg-gold-gradient text-emerald-ink">
                <ShoppingBag className="size-4.5" />
                <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-ivory text-emerald-deep">
                  <Check className="size-3" strokeWidth={3} />
                </span>
              </span>
              <span className="leading-tight">
                <span className="block text-[0.7rem] text-ivory/80">Nova venda!</span>
                <span className="block text-sm font-semibold text-gold-soft">R$ 249,90</span>
              </span>
            </div>

            <div
              className="chip-float absolute top-[38%] -right-[17%] sm:-right-[26%] flex items-center gap-2.5 rounded-lg border border-gold/50 bg-emerald-ink/85 px-3.5 py-2.5 backdrop-blur-sm"
              style={{ "--z": "50px", "--delay": "1.6s" } as CSSProperties}
            >
              <ShoppingCart className="size-5 text-gold" />
              <span className="text-[0.7rem] leading-tight text-ivory/85">
                <strong className="block text-xs font-semibold text-ivory">3 itens</strong>
                no carrinho
              </span>
            </div>

            <div
              className="chip-float absolute -right-[12%] bottom-[20%] sm:-right-[16%] flex size-14 items-center justify-center rounded-lg border border-gold/50 bg-emerald-ink/85 text-gold backdrop-blur-sm"
              style={{ "--z": "90px", "--delay": "2.4s" } as CSSProperties}
            >
              <BarChart3 className="size-7" />
            </div>
          </div>
        </div>
      </div>

      <div className="phone-shadow pointer-events-none absolute -bottom-10 left-1/2 h-14 w-[85%] -translate-x-1/2 blur-md" />
    </div>
  );
}

function StoreScreen() {
  const categories = [
    { label: "Bolsas", icon: ShoppingBag },
    { label: "Carteiras", icon: Wallet },
    { label: "Acessórios", icon: Gem },
  ];
  return (
    <div className="flex h-full flex-col text-ivory">
      <div className="flex items-center justify-between px-4 pt-9 pb-2.5">
        <Menu className="size-4" />
        <span className="flex flex-col items-center gap-0.5">
          <img src={emblem.url} alt="" width={20} height={20} className="size-5 object-contain" />
          <span className="text-[0.5rem] tracking-[0.3em] text-gold-soft">MENEZES STORE</span>
        </span>
        <ShoppingCart className="size-4" />
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <img
          src={bag.url}
          alt=""
          width={600}
          height={800}
          fetchPriority="high"
          className="screen-zoom size-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-emerald-ink/85 via-emerald-ink/10 to-transparent" />
        <div className="absolute inset-x-4 bottom-4">
          <p className="font-display text-2xl leading-none italic">Nova Coleção</p>
          <p className="mt-1 text-[0.6rem] text-ivory/80">Bolsas elegantes para o seu dia a dia.</p>
          <span className="mt-2.5 inline-flex rounded-full bg-gold-gradient px-3 py-1 text-[0.6rem] font-semibold text-emerald-ink">
            Comprar agora →
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-ivory px-3 pt-3 pb-5 text-emerald-deep">
        {categories.map(({ label, icon: Icon }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-md bg-emerald-deep/6 py-2">
            <Icon className="size-4 text-gold-deep" />
            <span className="text-[0.55rem] font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
