"use client";

import { useI18n } from "@/lib/i18n";
import type { Repo } from "@/lib/github";

const LANG_COLORS: Record<string, string> = {
  Python: "bg-blue-100 text-blue-700",
  Java: "bg-orange-100 text-orange-700",
  JavaScript: "bg-yellow-100 text-yellow-700",
  TypeScript: "bg-sky-100 text-sky-700",
  Go: "bg-cyan-100 text-cyan-700",
};

export default function Projects({ repos }: { repos: Repo[] }) {
  const { t } = useI18n();

  return (
    <section id="projects" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-semibold text-[#475569] uppercase tracking-widest mb-1">
              {t.projects.title}
            </h2>
            <p className="text-sm text-[#94A3B8]">{t.projects.subtitle}</p>
          </div>
          <a
            href="https://github.com/danielbgg"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#475569] hover:text-[#1E293B] border border-[#E2E8F0] px-3 py-1.5 rounded hover:bg-white transition-colors"
          >
            {t.projects.viewAll} ↗
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col p-5 bg-white border border-[#E2E8F0] rounded hover:border-[#CBD5E1] hover:shadow-sm transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-sm font-medium text-[#1E293B] group-hover:text-[#475569] transition-colors">
                  {repo.name}
                </span>
                <span className="text-[#CBD5E1] group-hover:text-[#475569] transition-colors text-xs">↗</span>
              </div>
              <p className="text-xs text-[#64748B] leading-relaxed flex-1 mb-4">
                {repo.description || "—"}
              </p>
              <div className="flex items-center gap-3">
                {repo.language && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      LANG_COLORS[repo.language] ?? "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {repo.language}
                  </span>
                )}
                {repo.stargazers_count > 0 && (
                  <span className="text-xs text-[#94A3B8]">★ {repo.stargazers_count}</span>
                )}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
