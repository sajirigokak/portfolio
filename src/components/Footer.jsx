import React from "react";
import { profile } from "../mock";

const Footer = () => {
  return (
    <footer className="border-t border-[#e6e0d6] bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-full overflow-hidden bg-[#1a1a1a] ring-1 ring-[#e6e0d6]">
            <img src={profile.photoUrl} alt={profile.name} className="w-full h-full object-cover" />
          </span>
          <div>
            <div className="font-display text-[18px] text-[#1a1a1a] font-semibold leading-tight">
              {profile.name}
            </div>
            <div className="mono text-[11px] text-[#8a8480] mt-0.5">
              {profile.title}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5 text-[12px] mono text-[#6a655f]">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link-underline">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="link-underline">
            Email
          </a>
        </div>
        <div className="text-[11px] mono text-[#8a8480]">
          © {new Date().getFullYear()} · Built with care.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
