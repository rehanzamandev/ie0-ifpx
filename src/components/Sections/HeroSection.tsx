import { ArrowRight, BookOpen, Globe, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { DICTIONARY_DATA } from '../../data/dictionary';
import { TOOLS_DATA } from '../../data/tools';
import { ResearchArticle, SectionId, ThemeMode } from '../../types';
import { NetworkBackground } from '../NetworkBackground';

interface HeroSectionProps {
  theme: ThemeMode;
  onNavigate: (section: SectionId) => void;
  completedCount: number;
  totalLessons: number;
  bookmarkCount: number;
  latestResearch: ResearchArticle[];
  onOpenArticle: (article: ResearchArticle) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_cyber_network_1798648901825.jpg';

export function HeroSection({
  theme,
  onNavigate,
  completedCount,
  totalLessons,
  bookmarkCount,
  latestResearch,
  onOpenArticle,
}: HeroSectionProps) {
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <section id="home" className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80">
      <div className="cyber-grid-bg absolute inset-0 opacity-60 pointer-events-none" aria-hidden="true" />
      <NetworkBackground theme={theme} />

      <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24 space-y-16">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
              Ethical Hacking &amp; Cyber Security Academy
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-slate-950 dark:text-white text-balance">
              MASTER THE DIGITAL WORLD
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
              Learn Ethical Hacking, Networking and Cyber Security from Beginner to Advanced—through structured defensive lessons, interactive network diagrams, and responsible security research.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('roadmap')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Start Learning <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('networking')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:border-cyan-500 text-slate-900 dark:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Networking
              </button>
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:border-violet-500 text-slate-900 dark:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Research Center
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 hover:border-cyan-500 text-slate-900 dark:text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Tools
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d1936] to-violet-950">
              <img
                src={HERO_IMAGE}
                alt="Architectural fiber-optic network operations center illuminated in cyan and violet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-[#050811]/25 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 space-y-1">
                <p className="text-xs font-medium text-cyan-300">Structured Defensive Curriculum</p>
                <p className="text-sm font-medium text-white">
                  35 Networking Lessons · Complete A–Z Dictionary · 10 Interactive Diagrams
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Learning Progress Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 hover:border-cyan-500/60 transition-colors cursor-pointer space-y-2"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">Roadmap Progress</p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {progressPct}%
            </p>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {completedCount} of {totalLessons} lessons completed
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('dictionary')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 hover:border-cyan-500/60 transition-colors cursor-pointer space-y-1.5"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">A–Z Glossary</p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">{DICTIONARY_DATA.length} Terms</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">Complete alphabetical guide with examples &amp; precautions</p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('wan')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 hover:border-violet-500/60 transition-colors cursor-pointer space-y-1.5"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">Featured Deep Dive</p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">WAN Academy</p>
            <p className="text-xs text-slate-600 dark:text-slate-300">Interactive Office A → ISP → WAN → Office B flow</p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="text-left rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 hover:border-cyan-500/60 transition-colors cursor-pointer space-y-1.5"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">Saved Study Items</p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
              {bookmarkCount} Bookmarks
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">Stored privately in your browser storage</p>
          </button>
        </div>

        {/* Featured Topics Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Curriculum Highlights</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Featured Topics</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dictionary')}
              className="text-sm font-medium text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer self-start sm:self-auto"
            >
              Browse full dictionary →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Ethical Hacking Foundations',
                desc: 'White/Black/Grey Hat ethics, legal boundaries, Pen Testing vs Vulnerability Assessment.',
                meta: 'Section 01 · Beginner',
                icon: ShieldCheck,
                section: 'ethical-hacking' as SectionId,
              },
              {
                title: 'Wide Area Networks (WAN)',
                desc: 'Deep architectural study with MPLS, SD-WAN, VPN security, and interactive routing diagram.',
                meta: 'Section 02 · Deep Dive',
                icon: Globe,
                section: 'wan' as SectionId,
              },
              {
                title: 'OSI & TCP/IP Models',
                desc: 'Layer-by-layer encapsulation from Physical wires to HTTPS applications with security risks.',
                meta: 'Section 03 · Intermediate',
                icon: Layers,
                section: 'osi' as SectionId,
              },
              {
                title: 'Security Tools Directory',
                desc: `${TOOLS_DATA.length} essential defensive utilities across packet analysis, SIEM, forensics, and research.`,
                meta: 'Section 04 · All Levels',
                icon: Wrench,
                section: 'tools' as SectionId,
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => onNavigate(card.section)}
                className="text-left rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 hover:border-cyan-500/60 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  <card.icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                  <p className="text-xs text-slate-500 dark:text-slate-400">{card.meta}</p>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {card.desc}
                  </p>
                </div>
                <span className="text-xs font-medium text-cyan-700 dark:text-cyan-400 inline-flex items-center gap-1">
                  Open lesson <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Latest Research + Beginner Roadmap Snapshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-violet-700 dark:text-violet-400">Educational Examples</p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Latest Research Guides</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="text-sm font-medium text-violet-700 dark:text-violet-400 hover:underline cursor-pointer whitespace-nowrap"
              >
                All guides →
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {latestResearch.slice(0, 3).map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onOpenArticle(art)}
                  className="w-full text-left py-4 hover:bg-cyan-500/5 px-2 -mx-2 rounded-lg transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {art.category} · {art.date}
                    </p>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {art.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 space-y-4">
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
              <BookOpen className="w-4 h-4" />
              <span className="text-xs font-medium">Beginner Learning Roadmap</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Start Your First 6 Steps</h3>
            <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {[
                '01. Computer Fundamentals',
                '02. Internet Basics & Client-Server',
                '03. Networking Fundamentals (LAN & WAN)',
                '04. IP Addresses & Subnetting',
                '05. Linux Introduction & Virtual Labs',
                '06. Cyber Security Basics & Ethics',
              ].map((step) => (
                <li key={step} className="flex items-center justify-between py-1 border-b border-slate-200/70 dark:border-slate-800/70 last:border-0">
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => onNavigate('roadmap')}
              className="w-full py-2.5 px-4 rounded-lg bg-slate-900 dark:bg-cyan-600 hover:bg-slate-800 dark:hover:bg-cyan-500 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Open Full Roadmap &amp; Track Progress
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
