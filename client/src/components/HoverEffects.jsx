import { useEffect } from "react";
import { gsap } from "../lib/gsap";

// Global hover behaviour, wired up with event delegation so components only
// need an attribute:
//   data-tilt        card leans towards the cursor, light glare follows it,
//                    and it wobbles back like jelly (data-tilt-max="14" = more lean)
//   data-magnetic    element is gently pulled towards the cursor
//                    (every .btn gets this automatically)
// Disabled on touch screens and for people who prefer reduced motion.
export default function HoverEffects() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const bound = new WeakSet();
    const cleanups = [];

    const bindTilt = (el) => {
      const max = parseFloat(el.dataset.tiltMax) || 8;
      gsap.set(el, { transformPerspective: 900 });

      const move = (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        gsap.to(el, {
          rotationY: (px - 0.5) * 2 * max,
          rotationX: -(py - 0.5) * 2 * max,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
      };
      const enter = () =>
        gsap.to(el, { scale: 1.03, y: -6, duration: 0.35, ease: "back.out(2)", overwrite: "auto" });
      const leave = () =>
        gsap.to(el, {
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          y: 0,
          duration: 0.9,
          ease: "elastic.out(1, 0.45)",
          overwrite: "auto",
        });

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointerleave", leave);
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "transform" });
      });
      enter(); // this call happens as the cursor is already over it
    };

    const bindMagnet = (el) => {
      const pull = parseFloat(el.dataset.magnetic) || 0.3;
      const move = (e) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - (r.left + r.width / 2)) * pull,
          y: (e.clientY - (r.top + r.height / 2)) * pull,
          duration: 0.3,
          ease: "power3.out",
          overwrite: "auto",
        });
      };
      const leave = () =>
        gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: "auto" });

      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "transform" });
      });
    };

    const onOver = (e) => {
      const t = e.target.closest?.("[data-tilt]");
      if (t && !bound.has(t)) {
        bound.add(t);
        bindTilt(t);
      }
      const m = e.target.closest?.("[data-magnetic], .btn");
      if (m && !bound.has(m)) {
        bound.add(m);
        bindMagnet(m);
      }
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
