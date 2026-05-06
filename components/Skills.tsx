"use client";

import { useI18n } from "@/lib/i18n";

export default function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-12">
          {t.skills.title}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.skills.categories.map((cat) => (
            <div key={cat.name}>
              <h3 className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wider mb-3">
                {cat.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs bg-white border border-[#E2E8F0] text-[#475569] rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
