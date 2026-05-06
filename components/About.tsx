"use client";

import { useI18n } from "@/lib/i18n";

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-8">
          {t.about.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <p className="text-[#1E293B] text-lg leading-relaxed">
            {t.about.body}
          </p>
          <div className="flex flex-col gap-3">
            {[t.about.tag1, t.about.tag2, t.about.tag3].map((tag) => (
              <div
                key={tag}
                className="flex items-center gap-3 px-4 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded text-sm text-[#475569]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#475569] flex-shrink-0" />
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
