import React from "react";
import { Mail, Github, Linkedin, ArrowUpRight, Download } from "lucide-react";
import { profile } from "../mock";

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

const ContactLink = ({ icon: Icon, label, value, href }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    className="group flex items-center justify-between gap-4 p-5 lg:p-6 bg-white border border-[#e6e0d6] rounded-xl hover:border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#faf8f5] btn-base"
  >
    <div className="flex items-center gap-4 min-w-0">
      <span className="w-11 h-11 rounded-lg bg-[#f3eee6] grid place-items-center text-[#1a1a1a] flex-shrink-0 group-hover:bg-white/10 group-hover:text-[#faf8f5] btn-base">
        <Icon size={18} />
      </span>
      <div className="min-w-0">
        <div className="mono text-[10.5px] uppercase tracking-[0.18em] text-[#8a8480] group-hover:text-[#c5b3c7]">
          {label}
        </div>
        <div className="text-[14px] truncate">{value}</div>
      </div>
    </div>
    <ArrowUpRight
      size={16}
      className="text-[#8a8480] group-hover:text-[#faf8f5] flex-shrink-0"
    />
  </a>
);

const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionLabel index="07" label="Contact" />
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[40px] sm:text-[60px] leading-[1.02] text-[#1a1a1a]">
              Let's <span className="italic text-[#8e7290]">build</span><br />something.
            </h2>
            <p className="mt-6 text-[15.5px] text-[#3a3a3a] leading-[1.75] max-w-md">
              Available for AI Engineer roles and short-term agent / RAG consulting. The fastest way to reach me is email — happy to share project walkthroughs, code samples, or a quick call.
            </p>
            <a
              href={profile.resumeUrl}
              download
              className="btn-base inline-flex items-center gap-2 mt-8 px-5 py-3 rounded-md bg-[#1a1a1a] text-[#faf8f5] text-[14px] hover:bg-[#8e7290]"
            >
              <Download size={15} />
              Download Resume
            </a>
          </div>

          <div className="lg:col-span-6 grid gap-3">
            <ContactLink
              icon={Mail}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactLink
              icon={Linkedin}
              label="LinkedIn"
              value="linkedin.com/in/sajiri-gokak"
              href={profile.linkedin}
            />
            <ContactLink
              icon={Github}
              label="GitHub"
              value="github.com/sajirigokak"
              href={profile.github}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
