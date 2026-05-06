import React, { useEffect, useState } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { profile, navItems } from "../mock";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
      const y = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= y) {
          setActive(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 btn-base ${
        scrolled
          ? "bg-[#faf8f5]/85 backdrop-blur-md border-b border-[#e6e0d6]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav("top")}
          className="flex items-center gap-2 group"
        >
          <span className="w-11 h-11 rounded-full overflow-hidden bg-[#1a1a1a] ring-1 ring-[#e6e0d6]">
            <img src={profile.photoUrl} alt={profile.name} className="w-full h-full object-cover" />
          </span>
          <div className="hidden sm:flex flex-col leading-tight text-left">
            <span className="font-display text-[20px] font-semibold text-[#1a1a1a] leading-none">Sajiri Gokak</span>
            <span className="text-[11.5px] text-[#8a8480] mono mt-1">AI Engineer · Portfolio</span>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`btn-base px-3 py-2 text-[13px] rounded-md ${
                active === item.id
                  ? "text-[#1a1a1a]"
                  : "text-[#6a655f] hover:text-[#1a1a1a]"
              }`}
            >
              <span className="relative">
                {item.label}
                {active === item.id && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#8e7290]" />
                )}
              </span>
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download
            className="btn-base hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-[13px] border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#faf8f5]"
          >
            <Download size={14} />
            Resume
          </a>
          <button
            onClick={() => handleNav("contact")}
            className="btn-base inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[13px] bg-[#1a1a1a] text-[#faf8f5] hover:bg-[#8e7290]"
          >
            Get in touch
            <ArrowUpRight size={14} />
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden ml-1 w-9 h-9 grid place-items-center rounded-md border border-[#e6e0d6]"
            aria-label="menu"
          >
            <div className="flex flex-col gap-[3px]">
              <span className="w-4 h-[1.5px] bg-[#1a1a1a]" />
              <span className="w-4 h-[1.5px] bg-[#1a1a1a]" />
              <span className="w-4 h-[1.5px] bg-[#1a1a1a]" />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#e6e0d6] bg-[#faf8f5]">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="text-left px-3 py-2.5 text-sm text-[#1a1a1a] hover:bg-[#f3eee6] rounded-md"
              >
                {item.label}
              </button>
            ))}
            <a
              href={profile.resumeUrl}
              download
              className="mt-2 inline-flex items-center gap-2 px-3 py-2.5 text-sm border border-[#1a1a1a] rounded-md"
            >
              <Download size={14} /> Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
