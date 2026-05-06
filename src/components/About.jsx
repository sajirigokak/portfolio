import React from "react";
import { about } from "../mock";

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

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="01" label="About" />
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] text-[#1a1a1a]">
              {about.headline}
            </h2>
            <div className="mt-8 space-y-5 text-[15.5px] text-[#3a3a3a] leading-[1.75] max-w-2xl">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 bg-white border border-[#e6e0d6] rounded-2xl p-7">
              <div className="flex items-center gap-2 mb-5">
                <span className="w-1 h-4 bg-[#8e7290] rounded-full" />
                <h4 className="mono text-[11px] uppercase tracking-[0.2em] text-[#6a655f]">
                  How I work
                </h4>
              </div>
              <ul className="space-y-4">
                {[
                  { k: "Prototype fast", v: "Get from vague problem to working demo in days, not weeks." },
                  { k: "Evaluate honestly", v: "Build the rubric before the prompt — measure quality, hallucinations, latency." },
                  { k: "Harden with safety", v: "RAG grounding, structured outputs, and guardrails before shipping." },
                  { k: "Document for handoff", v: "Prompt standards and evaluation criteria, so the next engineer can pick it up." }
                ].map((h, i) => (
                  <li key={i} className="border-l-2 border-[#8e7290] pl-4">
                    <div className="font-display text-[18px] text-[#1a1a1a] leading-tight">
                      {h.k}
                    </div>
                    <div className="mt-1 text-[13px] text-[#4a4a4a] leading-snug">
                      {h.v}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
