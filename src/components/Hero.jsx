import React from "react";
import { ArrowDown, MapPin, Sparkles } from "lucide-react";
import { profile } from "../mock";

const Hero = () => {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const focusAreas = [
    "LLM Orchestration",
    "RAG Architectures",
    "Prompt Engineering",
    "AI Agents",
    "LLM Evaluation",
    "Production GenAI"
  ];

  return (
    <section
      id="top"
      className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(1100px 500px at 80% -10%, rgba(142,114,144,0.18), transparent 60%), radial-gradient(800px 400px at 0% 30%, rgba(71,85,105,0.10), transparent 60%)"
          }}
        />
        <div className="grain absolute inset-0" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/70 border border-[#e6e0d6] backdrop-blur-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8e7290] animate-pulse" />
            <span className="text-[12px] mono text-[#4a4a4a] tracking-wide">
              {profile.availability}
            </span>
          </div>

          <h1 className="font-display text-[52px] sm:text-[80px] lg:text-[112px] leading-[0.96] text-[#1a1a1a] max-w-5xl">
            Building <span className="italic text-[#8e7290]">trustworthy</span>
            <br />
            AI agents that ship.
          </h1>

          <p className="mt-8 text-[16px] sm:text-[18px] text-[#4a4a4a] leading-relaxed max-w-2xl">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleScroll("projects")}
              className="btn-base inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#1a1a1a] text-[#faf8f5] text-[14px] hover:bg-[#8e7290]"
            >
              <Sparkles size={15} />
              View AI Projects
            </button>
            <button
              onClick={() => handleScroll("job-fit")}
              className="btn-base inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#1a1a1a] text-[#1a1a1a] text-[14px] hover:bg-[#1a1a1a] hover:text-[#faf8f5]"
            >
              Why I'm fit to be an AI Engineer
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] mono text-[#6a655f]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> {profile.location}
            </span>
            <span>{profile.title}</span>
            <span className="hidden sm:inline">·</span>
            <a href={`mailto:${profile.email}`} className="link-underline">
              {profile.email}
            </a>
          </div>

          <div className="mt-14 pt-10 border-t border-[#e6e0d6]">
            <div className="flex items-center gap-3 mb-5">
              <span className="mono text-[11px] tracking-[0.22em] uppercase text-[#8e7290]">
                Focus areas
              </span>
              <span className="h-[1px] flex-1 bg-[#e6e0d6]" />
            </div>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((f) => (
                <span
                  key={f}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-[#e6e0d6] text-[12.5px] mono text-[#3a3a3a] hover:border-[#8e7290] hover:text-[#8e7290] btn-base"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={() => handleScroll("about")}
          className="mt-16 inline-flex items-center gap-2 text-[12px] mono uppercase tracking-[0.18em] text-[#6a655f] hover:text-[#1a1a1a]"
        >
          <ArrowDown size={14} />
          Scroll to explore
        </button>
      </div>
    </section>
  );
};

export default Hero;
