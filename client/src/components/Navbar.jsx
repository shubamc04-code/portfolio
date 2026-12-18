import { useEffect, useState } from "react";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { NAV, PROFILE } from "../data";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      el && obs.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  const link = (n) => (
    <a
      key={n}
      href={`#${n.toLowerCase()}`}
      onClick={() => setOpen(false)}
      className={`rounded-lg px-3 py-2 text-sm transition ${active === n.toLowerCase() ? "bg-brand/15 text-white" : "text-slate-400 hover:text-white"}`}
    >
      {n}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "border-b border-white/10 bg-ink/80 backdrop-blur-lg" : ""}`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <a href="#home" className="text-lg font-bold tracking-wide text-white">
          SHUBHAM<span className="text-brand">.</span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">{NAV.map(link)}</div>
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resume}
            download
            className="btn-primary hidden px-4 py-2 sm:inline-flex"
          >
            <FiDownload /> Resume
          </a>
          <button
            className="rounded-lg p-2 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-1 px-5 pb-5 lg:hidden">
          {NAV.map(link)}
          <a href={PROFILE.resume} download className="btn-primary mt-2">
            <FiDownload /> Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
