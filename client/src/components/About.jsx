import { FaLayerGroup, FaServer, FaBrain } from "react-icons/fa";
import Section from "./Section";

const highlights = [
  [
    FaLayerGroup,
    "MERN Stack Development",
    "Responsive React frontends backed by Node, Express and MongoDB.",
  ],
  [
    FaServer,
    "Backend & REST API Development",
    "Clean, well-structured APIs with authentication and validation.",
  ],
  [
    FaBrain,
    "Problem Solving & DSA",
    "A strong foundation in data structures and algorithms.",
  ],
];

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-2">
        <div data-reveal className="space-y-4 leading-relaxed text-slate-400">
          <p>
            I'm <strong className="text-white">Shubham Chouhan</strong>, a
            Full-Stack Developer with a strong interest in building scalable and
            impactful web applications. I work primarily with JavaScript and the
            MERN stack, developing responsive frontend interfaces and robust
            backend systems.
          </p>
          <p>
            I enjoy solving technical problems, learning new technologies and
            transforming ideas into functional digital products.
          </p>
          <p>
            My technical foundation includes Data Structures and Algorithms,
            REST API development, database management, Docker and AWS
            fundamentals.
          </p>
          <p>
            I'm continuously improving my development skills and looking for
            opportunities to contribute to real-world software projects.
          </p>
        </div>
        <div className="grid gap-4">
          {highlights.map(([Icon, t, d]) => (
            <div key={t} data-tilt className="glass glass-hover flex gap-4 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <Icon size={22} className="pop-icon" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{t}</h3>
                <p className="mt-1 text-sm text-slate-400">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
