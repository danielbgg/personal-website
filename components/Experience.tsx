"use client";

import { useI18n } from "@/lib/i18n";

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-12">
          {t.experience.title}
        </h2>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-[#E2E8F0]" />
          <div className="flex flex-col gap-10">
            {t.experience.items.map((item, i) => (
              <div key={i} className="pl-8 relative">
                <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-[#475569]" />
                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <span className="font-semibold text-[#1E293B]">{item.company}</span>
                  <span className="text-sm text-[#64748B]">· {item.role}</span>
                </div>
                <p className="text-xs text-[#94A3B8] mb-2">{item.period}</p>
                <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
