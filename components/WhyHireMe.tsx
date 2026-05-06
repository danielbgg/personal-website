"use client";

import { useI18n } from "@/lib/i18n";

const ICONS = ["◈", "◉", "◎", "◐"];

export default function WhyHireMe() {
  const { t } = useI18n();

  return (
    <section id="why-me" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-12">
          {t.whyMe.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {t.whyMe.items.map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded"
            >
              <div className="text-[#475569] text-xl mb-4">{ICONS[i]}</div>
              <h3 className="font-semibold text-[#1E293B] mb-2">{item.title}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
