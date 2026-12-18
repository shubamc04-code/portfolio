import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { PROFILE } from "../data";

const symbols = [
  ["</>", "left-[4%] top-[22%]"],
  ["{ }", "right-[6%] top-[18%]"],
  ["=>", "left-[10%] bottom-[18%]"],
  ["[ ]", "right-[12%] bottom-[14%]"],
];

export default function Hero() {
  const root = useRef(null);

  // One page-load sequence: text lines rise in, the portrait pops with a bounce.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".h-badge", { y: 20, opacity: 0, duration: 0.6 })
        .from(
          ".h-title",
          { y: 40, opacity: 0, rotationX: -35, transformOrigin: "0% 100%", duration: 0.9 },
          "-=0.3",
        )
        .from(".h-fade", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
        .from(
          ".h-photo",
          { scale: 0.8, rotation: -6, opacity: 0, duration: 1.1, ease: "back.out(1.6)" },
          0.25,
        )
        .from(".h-chip", { scale: 0, rotation: -12, duration: 0.7, ease: "back.out(2.4)" }, "-=0.5");
    }, root);
    return () => ctx.revert();
  }, []);

  const socials = [
    [FaGithub, PROFILE.github, "GitHub"],
    [FaLinkedin, PROFILE.linkedin, "LinkedIn"],
    [FiMail, `mailto:${PROFILE.email}`, "Email"],
  ];
  return (
    <section
      ref={root}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div
        className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand/25 blur-[120px]"
        aria-hidden
      />
      <div
        className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-violet/25 blur-[120px]"
        aria-hidden
      />
      {symbols.map(([s, pos], i) => (
        <span
          key={s}
          aria-hidden
          className={`float absolute hidden font-mono text-2xl text-brand/30 md:block ${pos}`}
          style={{ animationDelay: `${i * 1.2}s` }}
        >
          {s}
        </span>
      ))}
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="badge h-badge inline-block">Open to opportunities</p>
          <h1 className="h-title mt-5 text-4xl font-bold leading-tight text-white sm:text-6xl">
            Hi <span className="wave" aria-hidden>👋</span> I'm{" "}
            <span className="bg-gradient-to-r from-brand to-violet bg-clip-text text-transparent">
              Shubham Chouhan
            </span>
          </h1>
          <h2 className="h-fade mt-3 text-xl font-semibold text-blue-300 sm:text-2xl">
            {PROFILE.title}
          </h2>
          <p className="h-fade mt-5 text-lg text-white/90">
            Building scalable web applications with modern technologies and
            clean code.
          </p>
          <p className="h-fade mt-4 max-w-xl text-slate-400">
            I'm a Full-Stack Developer passionate about creating modern,
            responsive and user-friendly web applications. I specialize in the
            MERN stack, REST APIs, database management and building practical
            software solutions.
          </p>
          <div className="h-fade mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View My Projects
            </a>
            <a href="#contact" className="btn-ghost">
              Contact Me
            </a>
          </div>
          <div className="h-fade mt-8 flex gap-3">
            {socials.map(([Icon, href, label]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                data-magnetic="0.4"
                className="glass glass-hover flex h-11 w-11 items-center justify-center text-white"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <div className="h-photo relative mx-auto w-full max-w-sm">
          <div
            className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-brand via-violet to-brand opacity-60 blur-xl"
            aria-hidden
          />
          <div
            data-tilt
            data-tilt-max="12"
            className="relative rounded-[2rem] bg-gradient-to-br from-brand to-violet p-[2px]"
          >
            <picture>
              <source srcSet="/shubham.webp" type="image/webp" />
              <img
                src="/shubham.jpg"
                alt="Shubham Chouhan, Full-Stack MERN Developer"
                width="640"
                height="800"
                fetchpriority="high"
                className="aspect-[4/5] w-full rounded-[calc(2rem-2px)] object-cover object-top"
              />
            </picture>
          </div>
          <div className="h-chip glass pointer-events-none absolute -bottom-5 -left-4 z-10 px-4 py-3 text-sm text-white shadow-xl">
            <span className="text-brand">MERN</span> Stack Developer
          </div>
        </div>
      </div>
    </section>
  );
}
