import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { jobFit } from "../mock";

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

const JobFit = () => {
  return (
    <section id="job-fit" className="py-24 lg:py-32 bg-[#1a1a1a] text-[#faf8f5] relative overflow-hidden">
      <div
        className="absolute inset-0 -z-0 opacity-30"
        style={{
          background:
            "radial-gradient(700px 320px at 90% 0%, rgba(142,114,144,0.4), transparent 60%)"
        }}
      />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="flex items-center gap-3 mb-6">
          <span className="mono text-[11px] tracking-[0.22em] uppercase text-[#c5b3c7]">
            06
          </span>
          <span className="h-[1px] w-10 bg-[#c5b3c7]" />
          <span className="mono text-[11px] tracking-[0.22em] uppercase text-[#9a948e]">
            Job Fit
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 mb-6">
              <Sparkles size={13} className="text-[#c5b3c7]" />
              <span className="mono text-[11.5px] text-[#e8e2d8] tracking-wide">
                AI Engineer · Role Fit
              </span>
            </div>
            <h2 className="font-display text-[36px] sm:text-[52px] leading-[1.02]">
              Why I'm fit to be an <span className="italic text-[#c5b3c7]">AI Engineer</span>.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-[15px] text-[#e8e2d8]/80 leading-[1.75]">
              {jobFit.intro}
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          {jobFit.matches.map((m, i) => (
            <div
              key={i}
              className="group bg-white/[0.03] border border-white/10 rounded-2xl p-5 lg:p-6 hover:bg-white/[0.06] hover:border-[#c5b3c7]/40 btn-base"
            >
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="mono text-[10.5px] uppercase tracking-[0.2em] text-[#9a948e]">
                      The role needs
                    </span>
                  </div>
                  <p className="text-[14.5px] text-[#e8e2d8] leading-[1.65]">
                    {m.jd}
                  </p>
                </div>
                <div className="lg:col-span-1 flex lg:justify-center">
                  <ArrowRight
                    size={18}
                    className="text-[#c5b3c7] mt-1 hidden lg:block"
                  />
                  <div className="h-px w-10 bg-[#c5b3c7]/40 lg:hidden my-2" />
                </div>
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="mono text-[10.5px] uppercase tracking-[0.2em] text-[#c5b3c7]">
                      My experience
                    </span>
                  </div>
                  <p className="text-[14.5px] text-[#faf8f5] leading-[1.65]">
                    {m.mine}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobFit;
