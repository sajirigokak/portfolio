import React from "react";
import { skillGroups } from "../mock";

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

const Skills = () => {
  const marqueeItems = [
    "Prompt Engineering",
    "RAG",
    "LangChain",
    "OpenAI GPT-4",
    "LLaMA 3.1",
    "Claude",
    "Pinecone",
    "Supabase",
    "Cloudflare Workers AI",
    "Vercel",
    "Streamlit",
    "Next.js",
    "Python",
    "FAISS",
    "LLM Evaluation",
    "Safety Guardrails"
  ];
  return (
    <section id="skills" className="py-24 lg:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="03" label="Skills & Stack" />
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[36px] sm:text-[48px] leading-[1.05] text-[#1a1a1a]">
              The toolkit behind the work.
            </h2>
            <p className="mt-5 text-[15px] text-[#4a4a4a] leading-[1.75] max-w-md">
              I keep a deliberately tight stack — the tools below are the ones I've shipped real features with, not just read about. Strong on Python and prompt orchestration, comfortable across the modern LLM stack.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
            {skillGroups.map((g, i) => (
              <div
                key={i}
                className="bg-white border border-[#e6e0d6] rounded-xl p-5 hover:border-[#8e7290] btn-base"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1 h-4 bg-[#8e7290] rounded-full" />
                  <h4 className="mono text-[11px] uppercase tracking-[0.18em] text-[#6a655f]">
                    {g.title}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="px-2.5 py-1 rounded-md bg-[#f3eee6] text-[11.5px] mono text-[#3a3a3a]"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-y border-[#e6e0d6] py-5">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-3 font-display text-[28px] sm:text-[36px] text-[#1a1a1a]/70"
              >
                {item}
                <span className="text-[#8e7290]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
