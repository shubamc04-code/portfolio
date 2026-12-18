import Section from './Section';
import { SKILLS } from '../data';

export default function Skills() {
  return (
    <Section id="skills" title="My Technical Skills">
      <div className="space-y-10">
        {SKILLS.map(({ group, items }) => (
          <div key={group}>
            <h3 data-reveal className="mb-4 text-lg font-semibold text-white">{group}</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {items.map(({ name, icon: Icon, color }) => (
                <div key={name} data-tilt className="glass glass-hover flex flex-col items-center gap-3 p-5 text-center">
                  <Icon size={34} style={{ color }} className="pop-icon" aria-hidden />
                  <span className="text-sm font-medium text-white">{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
