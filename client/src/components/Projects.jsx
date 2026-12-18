import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiCheckCircle, FiMaximize2 } from "react-icons/fi";
import Section from "./Section";
import ProjectPreview from "./ProjectPreview";
import ProjectLinks from "./ProjectLinks";
import { PROJECTS } from "../data";

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-panel sm:rounded-3xl"
      >
        <div className="relative aspect-video">
          <ProjectPreview project={project} />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black"
          >
            <FiX />
          </button>
        </div>
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <p className="text-sm text-blue-300">{project.category}</p>
            <h3 className="text-3xl font-bold text-white">{project.name}</h3>
            <p className="mt-3 text-slate-400">{project.description}</p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Key Features</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm text-slate-300">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-brand" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold text-white">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="badge">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <ProjectLinks project={project} />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [sel, setSel] = useState(null);
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <article
            key={p.id}
            data-tilt
            data-tilt-max="6"
            className="glass glass-hover group flex flex-col overflow-hidden"
          >
            <button
              onClick={() => setSel(p)}
              className="relative aspect-video overflow-hidden text-left"
              aria-label={`View details of ${p.name}`}
            >
              <div className="h-full w-full transition duration-700 ease-out group-hover:scale-110">
                <ProjectPreview project={p} />
              </div>
              <span className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/60 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
                <FiMaximize2 /> View details
              </span>
            </button>
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div>
                <p className="text-sm text-blue-300">{p.category}</p>
                <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-400">{p.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="badge">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                <button onClick={() => setSel(p)} className="btn-ghost">
                  Details
                </button>
                <ProjectLinks project={p} />
              </div>
            </div>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {sel && <Modal project={sel} onClose={() => setSel(null)} />}
      </AnimatePresence>
    </Section>
  );
}
