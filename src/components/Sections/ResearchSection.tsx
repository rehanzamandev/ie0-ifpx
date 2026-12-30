import { useMemo, useState } from 'react';
import { ArrowRight, BookMarked, X } from 'lucide-react';
import { RESEARCH_ARTICLES, RESEARCH_CATEGORIES, RESEARCH_CONCEPTS } from '../../data/academy';
import { ResearchArticle } from '../../types';

const RESEARCH_IMAGE = '/src/assets/images/cyber_research_lab_1798648902217.jpg';

interface ResearchSectionProps {
  selectedArticle: ResearchArticle | null;
  onSelectArticle: (article: ResearchArticle | null) => void;
}

export function ResearchSection({ selectedArticle, onSelectArticle }: ResearchSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const articles = useMemo(
    () => RESEARCH_ARTICLES.filter((a) => activeCategory === 'All' || a.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="research" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-14 border-b border-slate-200 dark:border-slate-800/80 scroll-mt-20">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-violet-700 dark:text-violet-400">Section 05 · Research Center</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            Cyber Security Research Center
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Learn how defenders study vulnerabilities, rate risks with CVE/CVSS, evaluate threat intelligence, and document findings ethically. Sample articles below are clearly labeled as <strong>educational examples</strong> referencing real public standards (RFCs, OWASP, and NIST).
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full min-h-[220px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
            <img
              src={RESEARCH_IMAGE}
              alt="Cybersecurity researcher analyzing abstract network graphs in a modern dark laboratory"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 12 Core Concepts Grid */}
      <div className="space-y-5">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Core Research Concepts</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {RESEARCH_CONCEPTS.map((c) => (
            <div key={c.id} className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 space-y-2.5">
              <h4 className="text-base font-semibold text-slate-900 dark:text-white">{c.title}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{c.summary}</p>
              <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 list-disc pl-4 pt-1">
                {c.keyPoints.map((kp) => <li key={kp}>{kp}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 8 Research Categories + Sample Educational Articles */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Research Categories &amp; Educational Articles</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            All sample articles below are educational guides summarizing verified industry standards—not fabricated advisories.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', ...RESEARCH_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {articles.map((art) => (
            <article
              key={art.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 flex flex-col justify-between gap-4 hover:border-violet-500/60 transition-colors"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-violet-700 dark:text-violet-400">
                  {art.category} · {art.date}
                </p>
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                  {art.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {art.introduction}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(art)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-700 dark:text-cyan-400 hover:underline self-start cursor-pointer"
              >
                Read full educational guide <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => onSelectArticle(null)}
            aria-hidden="true"
          />
          <article
            role="dialog"
            aria-modal="true"
            aria-label={selectedArticle.title}
            className="relative w-full max-w-3xl max-h-[86vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0a1226] shadow-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-violet-700 dark:text-violet-400">
                  {selectedArticle.category} · {selectedArticle.date}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Introduction</h4>
                <p>{selectedArticle.introduction}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Technical Explanation</h4>
                <p>{selectedArticle.technicalExplanation}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Security Impact</h4>
                <p>{selectedArticle.securityImpact}</p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-1">Prevention &amp; Defense</h4>
                <ul className="list-disc pl-5 space-y-1">
                  {selectedArticle.prevention.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5 flex items-center gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 text-cyan-500" /> References
                  </h4>
                  <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                    {selectedArticle.references.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1.5">Further Reading</h4>
                  <ul className="space-y-1 text-slate-500 dark:text-slate-400">
                    {selectedArticle.furtherReading.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
