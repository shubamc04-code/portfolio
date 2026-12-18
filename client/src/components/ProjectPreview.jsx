// Custom visual preview used until a real screenshot is set in data.js (project.image).
export default function ProjectPreview({ project }) {
  if (project.image)
    return (
      <img
        src={project.image}
        alt={`${project.name} screenshot`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  const bars = [40, 65, 50, 80, 60, 90, 70];
  return (
    <div
      className="flex h-full w-full flex-col bg-gradient-to-br from-[#0f1730] to-[#150f2e] p-4"
      role="img"
      aria-label={`${project.name} preview`}
    >
      <div className="mb-3 flex items-center gap-1.5">
        {["#ef4444", "#f59e0b", "#22c55e"].map((c) => (
          <span
            key={c}
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: c }}
          />
        ))}
        <span className="ml-3 rounded bg-white/10 px-3 py-0.5 text-[10px] text-slate-400">
          {project.name.toLowerCase()}.app
        </span>
      </div>
      {project.preview === "finance" ? (
        <div className="grid flex-1 grid-cols-3 gap-2">
          {["Balance", "Income", "Spent"].map((l, i) => (
            <div key={l} className="rounded-lg bg-white/5 p-2">
              <p className="text-[9px] text-slate-400">{l}</p>
              <div
                className="mt-1 h-2 w-3/4 rounded bg-gradient-to-r from-brand to-violet"
                style={{ opacity: 1 - i * 0.2 }}
              />
            </div>
          ))}
          <div className="col-span-3 flex items-end gap-1.5 rounded-lg bg-white/5 p-3">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-brand to-violet"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-2">
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-[10px] text-blue-300">Interviewer</p>
            <div className="mt-1.5 h-2 w-5/6 rounded bg-white/20" />
            <div className="mt-1.5 h-2 w-2/3 rounded bg-white/10" />
          </div>
          <div className="ml-6 rounded-lg bg-brand/20 p-3">
            <p className="text-[10px] text-violet-300">You</p>
            <div className="mt-1.5 h-2 w-4/5 rounded bg-white/20" />
          </div>
          <div className="mt-auto flex items-center gap-2 rounded-lg bg-white/5 p-2">
            <span className="text-[10px] text-slate-400">Resume score</span>
            <div className="h-2 flex-1 rounded bg-white/10">
              <div className="h-2 w-3/4 rounded bg-gradient-to-r from-brand to-violet" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
