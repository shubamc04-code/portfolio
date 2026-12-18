import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const head = {
        trigger: ".sec-head",
        start: "top 88%",
        once: true,
      };
      gsap.from(".sec-head > h2, .sec-head > p", {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: head,
      });
      gsap.from(".sec-bar", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: head,
      });

      // Cards pop in as a group, a little staggered, when they scroll into view.
      const cards = gsap.utils
        .toArray(".glass, [data-reveal]", ref.current)
        .filter((el) => !el.parentElement.closest(".glass, [data-reveal]"));
      if (cards.length) {
        gsap.set(cards, { opacity: 0, y: 44, scale: 0.94 });
        ScrollTrigger.batch(cards, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.09,
              ease: "back.out(1.5)",
              overwrite: true,
              clearProps: "opacity,transform",
            }),
        });
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`relative mx-auto max-w-6xl px-5 py-20 sm:px-8 ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="sec-head">
        <h2
          id={`${id}-title`}
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-slate-400">{subtitle}</p>
        )}
        <div className="sec-bar mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-brand to-violet" />
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}
