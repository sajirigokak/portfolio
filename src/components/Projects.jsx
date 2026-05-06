import React, { useState } from "react";
import { ArrowUpRight, X, CheckCircle2, Calendar, Target, Wrench, TrendingUp } from "lucide-react";
import { projects } from "../mock";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";

const SectionLabel = ({ index, label }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="mono text-[11px] tracking-[0.22em] uppercase text-[#8e7290]">
      {index}
    </span>
    <span className="h-[1px] w-10 bg-[#8e7290]" />
    <span className="mono text-[11px] tracking-[0.22em] uppercase text-[#6a655f]">
      {label}
    </span>
  </div>
);

const StatusBadge = ({ tone, children }) => {
  const styles =
    tone === "live"
      ? "bg-[#eef3f7] text-[#475569] border-[#cdd7e1]"
      : "bg-[#f3eee6] text-[#6a655f] border-[#e6e0d6]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] mono border ${styles}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          tone === "live" ? "bg-[#475569]" : "bg-[#8e7290]"
        }`}
      />
      {children}
    </span>
  );
};

const ProjectCard = ({ project, onOpen, idx }) => {
  const accentColor = project.accent === "slate" ? "#475569" : "#8e7290";
  return (
    <article
      className="group relative bg-white border border-[#e6e0d6] rounded-2xl overflow-hidden hover:shadow-[0_30px_70px_-40px_rgba(26,26,26,0.35)] btn-base"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" ? onOpen(project) : null)}
    >
      <div
        className="h-1.5 w-full"
        style={{ background: accentColor }}
      />
      <div className="p-7 lg:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="mono text-[11px] text-[#8a8480]">
                Project / 0{idx + 1}
              </span>
              <StatusBadge tone={project.statusTone}>{project.status}</StatusBadge>
            </div>
            <h3 className="font-display text-[28px] sm:text-[32px] leading-tight text-[#1a1a1a] group-hover:text-[#8e7290] btn-base">
              {project.name}
            </h3>
          </div>
          <span className="mt-1 w-10 h-10 grid place-items-center rounded-full border border-[#e6e0d6] text-[#1a1a1a] group-hover:bg-[#1a1a1a] group-hover:text-[#faf8f5] group-hover:border-[#1a1a1a] btn-base">
            <ArrowUpRight size={16} />
          </span>
        </div>

        <p className="mt-4 text-[14.5px] text-[#4a4a4a] leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-md bg-[#f3eee6] border border-[#e6e0d6] text-[11.5px] mono text-[#4a4a4a]"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 6 && (
            <span className="px-2.5 py-1 text-[11.5px] mono text-[#8a8480]">
              +{project.tech.length - 6}
            </span>
          )}
        </div>

        <div className="mt-7 flex items-center justify-between pt-5 border-t border-[#efe9df]">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] mono text-[#6a655f]">
            <Calendar size={12} />
            {project.period}
          </span>
          <span className="text-[12px] text-[#1a1a1a] link-underline">
            View work
          </span>
        </div>
      </div>
    </article>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const accentColor = project.accent === "slate" ? "#475569" : "#8e7290";

  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl p-0 bg-[#faf8f5] border-[#e6e0d6] max-h-[90vh] overflow-y-auto">
        <DialogTitle className="sr-only">{project.name}</DialogTitle>
        <DialogDescription className="sr-only">
          {project.summary}
        </DialogDescription>

        <div className="sticky top-0 z-10 bg-[#faf8f5]/90 backdrop-blur-md border-b border-[#e6e0d6] px-7 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <StatusBadge tone={project.statusTone}>{project.status}</StatusBadge>
            <span className="mono text-[11px] text-[#8a8480]">{project.period}</span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 grid place-items-center rounded-full border border-[#e6e0d6] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#faf8f5] hover:border-[#1a1a1a] btn-base"
          >
            <X size={15} />
          </button>
        </div>

        <div className="px-7 lg:px-10 py-8">
          <div
            className="h-1 w-12 rounded-full mb-5"
            style={{ background: accentColor }}
          />
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.05] text-[#1a1a1a]">
            {project.name}
          </h2>
          <p className="mt-4 text-[15.5px] text-[#3a3a3a] leading-[1.7]">
            {project.summary}
          </p>

          <div className="mt-10">
            <div className="flex items-center gap-2 mb-3">
              <Target size={14} className="text-[#8e7290]" />
              <h4 className="mono text-[11px] tracking-[0.2em] uppercase text-[#6a655f]">
                Purpose
              </h4>
            </div>
            <p className="text-[14.5px] text-[#3a3a3a] leading-[1.7]">
              {project.purpose}
            </p>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={14} className="text-[#8e7290]" />
              <h4 className="mono text-[11px] tracking-[0.2em] uppercase text-[#6a655f]">
                Key Features
              </h4>
            </div>
            <ul className="space-y-2.5">
              {project.features.map((f, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-[14.5px] text-[#3a3a3a] leading-[1.7]"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: accentColor }}
                  />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={14} className="text-[#8e7290]" />
              <h4 className="mono text-[11px] tracking-[0.2em] uppercase text-[#6a655f]">
                Tools & Technologies
              </h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-md bg-white border border-[#e6e0d6] text-[12.5px] mono text-[#3a3a3a]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#e6e0d6]">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} className="text-[#8e7290]" />
              <h4 className="mono text-[11px] tracking-[0.2em] uppercase text-[#6a655f]">
                Role & Status
              </h4>
            </div>
            <p className="text-[14.5px] text-[#3a3a3a] leading-[1.7]">
              {project.role}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="py-24 lg:py-32 bg-[#f3eee6]/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="02" label="AI Projects" />
        <div className="flex items-end justify-between gap-6 flex-wrap mb-14">
          <h2 className="font-display text-[36px] sm:text-[52px] leading-[1.02] text-[#1a1a1a] max-w-3xl">
            Three projects. From <span className="italic text-[#8e7290]">prompt</span> to <span className="italic text-[#475569]">production</span>.
          </h2>
          <p className="text-[14px] text-[#6a655f] max-w-md">
            Click any card to see purpose, features, the stack used, and what the project actually delivered.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              idx={i}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

export default Projects;
