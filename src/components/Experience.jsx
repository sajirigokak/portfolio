import React from "react";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "../mock";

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

const Experience = () => {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-[#f3eee6]/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="04" label="Experience" />
        <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] text-[#1a1a1a] mb-14 max-w-3xl">
          Where I've shipped — enterprise systems to AI orchestration.
        </h2>

        <div className="relative">
          <div className="absolute left-3 lg:left-4 top-2 bottom-2 w-px bg-[#e6e0d6]" />
          <div className="space-y-12">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-10 lg:pl-14">
                <div className="absolute left-0 lg:left-1 top-1 w-7 h-7 rounded-full bg-[#1a1a1a] text-[#faf8f5] grid place-items-center">
                  <Briefcase size={13} />
                </div>
                <div className="bg-white border border-[#e6e0d6] rounded-2xl p-7 lg:p-8 hover:border-[#8e7290] btn-base">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-display text-[26px] text-[#1a1a1a] leading-tight">
                      {job.role}
                    </h3>
                    <span className="mono text-[11.5px] text-[#6a655f]">{job.period}</span>
                  </div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-[14px] text-[#8e7290] font-medium">
                      {job.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11.5px] mono text-[#8a8480]">
                      <MapPin size={11} /> {job.location}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {job.bullets.map((b, k) => (
                      <li
                        key={k}
                        className="flex gap-3 text-[14px] text-[#3a3a3a] leading-[1.7]"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#8e7290] flex-shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
