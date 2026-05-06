"use client";

import { useI18n } from "@/lib/i18n";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { t, lang, toggle } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#experience", label: t.nav.experience },
    { href: "#projects", label: t.nav.projects },
    { href: "#why-me", label: t.nav.whyMe },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-200 ${
        scrolled ? "bg-white/90 backdrop-blur border-b border-[#E2E8F0] shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-semibold text-[#1E293B] text-sm tracking-tight">
          dbgg
        </span>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#64748B] hover:text-[#1E293B] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          onClick={toggle}
          className="text-xs font-medium px-3 py-1.5 rounded border border-[#E2E8F0] text-[#475569] hover:bg-[#F1F5F9] transition-colors"
        >
          {lang === "pt" ? "EN" : "PT"}
        </button>
      </div>
    </nav>
  );
}
