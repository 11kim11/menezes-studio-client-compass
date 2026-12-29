import { useEffect, useRef } from "react";

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  ttl: number;
  soft: boolean;
};

const MAX_SPARKS = 160;

/**
 * Gold sparks that follow the finger (or the mouse) across the page. Drawn on a
 * canvas that never receives touches, so scrolling and taps work as before.
 * Off for visitors who prefer reduced motion.
 */
export function TouchTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const styles = getComputedStyle(document.documentElement);
    const gold = styles.getPropertyValue("--gold").trim() || "gold";
    const goldSoft = styles.getPropertyValue("--gold-soft").trim() || gold;

    const sparks: Spark[] = [];
    let frame = 0;
    let lastTime = 0;
    let lastX = 0;
    let lastY = 0;
    let hasLast = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      context.globalCompositeOperation = "lighter";

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        if (!spark) continue;
        spark.life += delta;
        if (spark.life >= spark.ttl) {
          sparks.splice(index, 1);
          continue;
        }
        spark.x += spark.vx * delta;
        spark.y += spark.vy * delta;
        spark.vy -= 26 * delta;
        const fade = 1 - spark.life / spark.ttl;
        const radius = spark.size * (0.4 + fade * 0.6);

        context.globalAlpha = fade * 0.22;
        context.fillStyle = gold;
        context.beginPath();
        context.arc(spark.x, spark.y, radius * 3.2, 0, Math.PI * 2);
        context.fill();

        context.globalAlpha = fade;
        context.fillStyle = spark.soft ? goldSoft : gold;
        context.beginPath();
        context.arc(spark.x, spark.y, radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
      frame = sparks.length > 0 ? requestAnimationFrame(draw) : 0;
    };

    const emit = (x: number, y: number, count: number) => {
      for (let index = 0; index < count; index += 1) {
        if (sparks.length >= MAX_SPARKS) sparks.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 8 + Math.random() * 34;
        sparks.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 10,
          size: 1 + Math.random() * 2.4,
          life: 0,
          ttl: 0.55 + Math.random() * 0.6,
          soft: Math.random() > 0.5,
        });
      }
      if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    // Spread sparks along the path so a fast swipe leaves no gaps.
    const trail = (x: number, y: number) => {
      if (!hasLast) {
        hasLast = true;
        lastX = x;
        lastY = y;
        emit(x, y, 6);
        return;
      }
      const distance = Math.hypot(x - lastX, y - lastY);
      if (distance < 4) return;
      const steps = Math.min(Math.ceil(distance / 14), 8);
      for (let step = 1; step <= steps; step += 1) {
        const progress = step / steps;
        emit(lastX + (x - lastX) * progress, lastY + (y - lastY) * progress, 2);
      }
      lastX = x;
      lastY = y;
    };

    const onTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) trail(touch.clientX, touch.clientY);
    };
    const onTouchEnd = () => {
      hasLast = false;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") trail(event.clientX, event.clientY);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] size-full"
    />
  );
}
