"use client";

import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="min-h-screen flex items-center bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 py-32">
        <p className="text-sm font-medium text-[#475569] uppercase tracking-widest mb-4">
          {t.hero.role}
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-[#1E293B] leading-tight mb-6">
          {t.hero.title}
        </h1>
        <p className="text-lg text-[#64748B] max-w-xl mb-10 leading-relaxed">
          {t.hero.description}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-[#475569] text-white text-sm font-medium rounded hover:bg-[#334155] transition-colors"
          >
            {t.hero.cta}
          </a>
          <a
            href="https://www.linkedin.com/in/danielbgg"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-[#E2E8F0] text-[#475569] text-sm font-medium rounded hover:bg-[#F1F5F9] transition-colors"
          >
            {t.hero.linkedin} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
