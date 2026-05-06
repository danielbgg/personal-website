"use client";

import { useI18n } from "@/lib/i18n";

export default function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-6">
          {t.contact.title}
        </h2>
        <p className="text-[#64748B] mb-8 max-w-md mx-auto">
          {t.contact.description}
        </p>
        <a
          href="https://www.linkedin.com/in/danielbgg"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#475569] text-white text-sm font-medium rounded hover:bg-[#334155] transition-colors"
        >
          {t.contact.cta} ↗
        </a>
      </div>
      <div className="max-w-5xl mx-auto px-6 mt-24 pt-8 border-t border-[#E2E8F0]">
        <p className="text-xs text-[#CBD5E1] text-center">
          © {new Date().getFullYear()} Daniel B. G. Gonçalves
        </p>
      </div>
    </section>
  );
}
