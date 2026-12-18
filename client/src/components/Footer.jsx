import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiMail, FiArrowUp } from "react-icons/fi";
import { NAV, PROFILE } from "../data";

export default function Footer() {
  const icons = [
    [FaGithub, PROFILE.github, "GitHub"],
    [FaLinkedin, PROFILE.linkedin, "LinkedIn"],
    [FiMail, `mailto:${PROFILE.email}`, "Email"],
  ];
  return (
    <footer className="border-t border-white/10 bg-panel/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">SHUBHAM CHOUHAN</p>
          <p className="mt-1 text-sm text-slate-400">
            Full-Stack MERN Developer
          </p>
          <div className="mt-4 flex gap-3">
            {icons.map(([Icon, href, l]) => (
              <a
                key={l}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={l}
                data-magnetic="0.4"
                className="glass glass-hover flex h-10 w-10 items-center justify-center text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <p className="mb-3 font-semibold text-white">Quick Links</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => (
              <li key={n}>
                <a
                  href={`#${n.toLowerCase()}`}
                  className="text-slate-400 hover:text-white"
                >
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:text-right">
          <a href="#home" className="btn-ghost">
            <FiArrowUp /> Back to top
          </a>
        </div>
      </div>
      <p className="border-t border-white/5 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Shubham Chouhan. All rights reserved.
      </p>
    </footer>
  );
}
