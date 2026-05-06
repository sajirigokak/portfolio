import React from "react";
import { GraduationCap } from "lucide-react";
import { education } from "../mock";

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

const Education = () => {
  return (
    <section id="education" className="py-24 lg:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="05" label="Education" />
        <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] text-[#1a1a1a] mb-14 max-w-3xl">
          Academic foundation.
        </h2>
        <div className="grid lg:grid-cols-2 gap-6">
          {education.map((e, i) => (
            <div
              key={i}
              className="bg-white border border-[#e6e0d6] rounded-2xl p-7 lg:p-8 hover:border-[#8e7290] btn-base"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#f3eee6] grid place-items-center text-[#8e7290] flex-shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <h3 className="font-display text-[24px] text-[#1a1a1a] leading-tight">
                      {e.school}
                    </h3>
                    <span className="mono text-[11.5px] text-[#6a655f]">
                      {e.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#8e7290] font-medium">{e.degree}</p>
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-[#efe9df]">
                <h4 className="mono text-[11px] uppercase tracking-[0.18em] text-[#6a655f] mb-3">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {e.courses.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 rounded-md bg-[#f3eee6] text-[11.5px] mono text-[#3a3a3a]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
