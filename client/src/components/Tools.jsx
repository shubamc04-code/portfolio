import Section from "./Section";
import { TOOLS } from "../data";

export default function Tools() {
  return (
    <Section id="tools" title="Tools I Work With">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map(({ name, icon: Icon, color, desc }) => (
          <div
            key={name}
            data-tilt
            className="glass glass-hover flex items-start gap-4 p-5"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5">
              <Icon size={30} style={{ color }} className="pop-icon" aria-hidden />
            </div>
            <div>
              <h3 className="font-semibold text-white">{name}</h3>
              <p className="mt-1 text-sm text-slate-400">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
