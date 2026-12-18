import { FiAward, FiBookOpen } from "react-icons/fi";
import Section from "./Section";
import { EDUCATION, CERTS } from "../data";

export default function Education() {
  return (
    <>
      <Section id="education" title="Education">
        <div className="relative ml-4 space-y-6 border-l border-brand/30 pl-8">
          {EDUCATION.map((e) => (
            <div key={e.title} className="relative glass p-6">
              <span className="absolute -left-[41px] top-7 h-3 w-3 rounded-full bg-brand ring-4 ring-ink" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                  <FiBookOpen className="text-brand" />
                  {e.title}
                </h3>
                <span className="badge">{e.period}</span>
              </div>
              <div className="mt-3 space-y-1 text-sm text-slate-400">
                {e.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="certifications" title="Certifications" className="!pt-0">
        <div className="grid gap-4 md:grid-cols-3">
          {CERTS.map((c) => (
            <div
              key={c}
              data-tilt
              className="glass glass-hover flex items-start gap-3 p-5"
            >
              <FiAward size={24} className="pop-icon mt-0.5 shrink-0 text-violet" />
              <p className="text-sm font-medium text-white">{c}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
