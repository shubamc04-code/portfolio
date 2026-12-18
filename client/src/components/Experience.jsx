import { FiBriefcase } from "react-icons/fi";
import Section from "./Section";
import { EXPERIENCE as E } from "../data";

export default function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <div className="relative ml-4 border-l border-brand/30 pl-8">
        <span className="absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand to-violet text-white shadow-lg shadow-brand/40">
          <FiBriefcase size={15} />
        </span>
        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-white">{E.role}</h3>
          <p className="mt-1 text-blue-300">{E.company}</p>
          <ul className="mt-4 space-y-2 text-slate-400">
            {E.points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
