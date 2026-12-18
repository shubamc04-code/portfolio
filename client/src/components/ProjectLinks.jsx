import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

export default function ProjectLinks({ project, stop }) {
  const btn = (href, label, Icon, cls) =>
    href ? (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={stop}
        className={cls}
      >
        <Icon /> {label}
      </a>
    ) : (
      <button
        type="button"
        disabled
        title="Link will be added soon"
        className={cls}
      >
        <Icon /> {label}
      </button>
    );
  return (
    <div className="flex flex-wrap gap-3">
      {btn(project.live, "Live Demo", FiExternalLink, "btn-primary")}
      {btn(project.github, "GitHub Repository", FaGithub, "btn-ghost")}
    </div>
  );
}
