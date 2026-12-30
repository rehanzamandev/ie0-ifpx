import { useEffect, useMemo, useState } from 'react';
import { ArrowUp, Bookmark, Trash2, X } from 'lucide-react';
import { FAQ_ITEMS, RESEARCH_ARTICLES, RESEARCH_CONCEPTS, ROADMAP_LESSONS } from './data/academy';
import { DICTIONARY_DATA } from './data/dictionary';
import { NETWORKING_TOPICS, OSI_LAYERS } from './data/networking';
import { TOOLS_DATA } from './data/tools';
import { BookmarkItem, ResearchArticle, SearchDocument, SectionId, ThemeMode } from './types';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { HeroSection } from './components/Sections/HeroSection';
import { EthicalHackingSection } from './components/Sections/EthicalHackingSection';
import { DictionarySection } from './components/Sections/DictionarySection';
import { NetworkingSection } from './components/Sections/NetworkingSection';
import { ToolsSection } from './components/Sections/ToolsSection';
import { ResearchSection } from './components/Sections/ResearchSection';
import { RoadmapAndLabSection } from './components/Sections/RoadmapAndLabSection';
import { AboutContactPrivacySection } from './components/Sections/AboutContactPrivacySection';

const STORAGE_THEME = 'cyber-nexus-theme';
const STORAGE_BOOKMARKS = 'cyber-nexus-bookmarks';
const STORAGE_PROGRESS = 'cyber-nexus-roadmap-done';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_BOOKMARKS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROGRESS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [toolsFilter, setToolsFilter] = useState<string | undefined>(undefined);
  const [selectedArticle, setSelectedArticle] = useState<ResearchArticle | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(bookmarks));
    } catch {
      // ignore
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS, JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  // Ctrl/Cmd + K global search shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Reading progress + back-to-top + active section tracking
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setReadingProgress(pct);
      setShowBackTop(scrollTop > 480);

      const ids: SectionId[] = ['home', 'ethical-hacking', 'dictionary', 'networking', 'wan', 'osi', 'tools', 'research', 'roadmap', 'lab', 'about'];
      let current: SectionId = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2200);
  };

  const handleCopy = (text: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast('Copied definition to clipboard');
  };

  const handleToggleBookmark = (item: BookmarkItem) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      showToast(exists ? `Removed "${item.title}" from bookmarks` : `Bookmarked "${item.title}"`);
      return exists ? prev.filter((b) => b.id !== item.id) : [item, ...prev];
    });
  };

  const handleToggleLesson = (id: string) => {
    setCompletedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleNavigate = (section: SectionId, filter?: string) => {
    if (section === 'tools' && filter) {
      setToolsFilter(filter);
    }
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Build comprehensive local search index across every website section
  const searchDocuments: SearchDocument[] = useMemo(() => {
    const docs: SearchDocument[] = [];

    // Highlighted WAN deep lesson
    docs.push({
      id: 'sr-wan-deep',
      title: 'WAN — Wide Area Network (Deep Learning Lesson)',
      snippet: 'Full form, architecture (Office A → Router → ISP → WAN → Router → Office B), MPLS, SD-WAN, WAN vs LAN, banks, security & troubleshooting.',
      body: 'wide area network wan office router isp backbone mpls sd-wan vpn bgp troubleshooting comparison lan man',
      category: 'WAN Academy',
      section: 'wan',
      keywords: ['WAN', 'Wide Area Network', 'MPLS', 'SD-WAN', 'BGP'],
    });

    docs.push({
      id: 'sr-ethical-hacking',
      title: 'What is Ethical Hacking? (White, Grey & Black Hat)',
      snippet: 'Authorization, legal boundaries, penetration testing, vulnerability assessment, responsible disclosure, advantages & disadvantages.',
      body: 'ethical hacking white hat black hat grey hat penetration testing vulnerability assessment responsible disclosure permission safety legal',
      category: 'Cyber Security',
      section: 'ethical-hacking',
      keywords: ['Ethical Hacking', 'Cyber Security', 'White Hat', 'Penetration Testing'],
    });

    for (const d of DICTIONARY_DATA) {
      docs.push({
        id: `sr-${d.id}`,
        title: d.term,
        snippet: d.shortDef,
        body: `${d.whyUsed} ${d.howItWorks} ${d.realWorldExample} ${d.relatedTopics.join(' ')}`,
        category: 'Dictionary',
        section: d.term === 'WAN' ? 'wan' : 'dictionary',
        keywords: [d.letter, d.term, ...d.relatedTopics],
      });
    }

    for (const n of NETWORKING_TOPICS) {
      docs.push({
        id: `sr-${n.id}`,
        title: n.title,
        snippet: n.summary,
        body: `${n.details} ${n.example} ${n.keyTakeaway}`,
        category: 'Networking',
        section: n.number === 4 ? 'wan' : 'networking',
        keywords: [n.category, n.title],
      });
    }

    for (const o of OSI_LAYERS) {
      docs.push({
        id: `sr-osi-${o.layer}`,
        title: `OSI Layer ${o.layer} — ${o.name}`,
        snippet: o.purpose,
        body: `${o.functions.join(' ')} ${o.protocols.join(' ')} ${o.securityConcerns.join(' ')}`,
        category: 'OSI Model',
        section: 'osi',
        keywords: ['OSI', `Layer ${o.layer}`, o.name, ...o.protocols],
      });
    }

    for (const t of TOOLS_DATA) {
      docs.push({
        id: `sr-${t.id}`,
        title: t.name,
        snippet: t.tagline,
        body: `${t.whatIsIt} ${t.mainPurpose} ${t.features.join(' ')}`,
        category: 'Tools',
        section: 'tools',
        keywords: [t.name, t.category, ...t.os],
      });
    }

    for (const c of RESEARCH_CONCEPTS) {
      docs.push({
        id: `sr-${c.id}`,
        title: c.title,
        snippet: c.summary,
        body: c.keyPoints.join(' '),
        category: 'Research',
        section: 'research',
        keywords: [c.title, 'Research'],
      });
    }

    for (const a of RESEARCH_ARTICLES) {
      docs.push({
        id: `sr-${a.id}`,
        title: a.title,
        snippet: a.introduction,
        body: `${a.technicalExplanation} ${a.securityImpact}`,
        category: 'Research',
        section: 'research',
        keywords: [a.category],
      });
    }

    for (const r of ROADMAP_LESSONS) {
      docs.push({
        id: `sr-${r.id}`,
        title: `${r.level}: ${r.title}`,
        snippet: r.summary,
        body: r.topics.join(' '),
        category: 'Roadmap',
        section: 'roadmap',
        keywords: [r.level, r.title],
      });
    }

    for (const f of FAQ_ITEMS) {
      docs.push({
        id: `sr-${f.id}`,
        title: f.question,
        snippet: f.answer,
        body: f.answer,
        category: 'FAQ',
        section: 'faq',
        keywords: [f.category],
      });
    }

    return docs;
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#050811] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
        activeSection={activeSection}
        readingProgress={readingProgress}
        bookmarkCount={bookmarks.length}
        onOpenBookmarks={() => setBookmarksOpen(true)}
      />

      <main>
        <HeroSection
          theme={theme}
          onNavigate={handleNavigate}
          completedCount={completedIds.length}
          totalLessons={ROADMAP_LESSONS.length}
          bookmarkCount={bookmarks.length}
          latestResearch={RESEARCH_ARTICLES}
          onOpenArticle={(art) => {
            setSelectedArticle(art);
            handleNavigate('research');
          }}
        />
        <EthicalHackingSection />
        <DictionarySection
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onCopy={handleCopy}
        />
        <NetworkingSection
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          onCopy={handleCopy}
        />
        <ToolsSection
          bookmarks={bookmarks}
          onToggleBookmark={handleToggleBookmark}
          externalCategory={toolsFilter}
        />
        <ResearchSection
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
        <RoadmapAndLabSection
          completedIds={completedIds}
          onToggleLesson={handleToggleLesson}
          onResetProgress={() => {
            setCompletedIds([]);
            showToast('Roadmap progress cleared');
          }}
          onNavigate={handleNavigate}
        />
        <AboutContactPrivacySection onNavigate={handleNavigate} />
      </main>

      {/* Global Search Engine Modal */}
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        documents={searchDocuments}
        onSelectResult={(section) => handleNavigate(section)}
      />

      {/* Saved Bookmarks Drawer */}
      {bookmarksOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setBookmarksOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-80 max-w-[90vw] h-full bg-white dark:bg-[#080f21] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800">
              <span className="inline-flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <Bookmark className="w-4 h-4 text-violet-500" /> Saved Bookmarks ({bookmarks.length})
              </span>
              <button
                type="button"
                onClick={() => setBookmarksOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close bookmarks"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {bookmarks.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400 py-10 text-center">
                  No bookmarks yet. Tap the bookmark icon on any dictionary term, networking lesson, or tool.
                </p>
              ) : (
                bookmarks.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setBookmarksOpen(false);
                        handleNavigate(b.section);
                      }}
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-xs text-cyan-700 dark:text-cyan-400">{b.category}</p>
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{b.title}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(b)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 cursor-pointer shrink-0"
                      aria-label={`Remove ${b.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Back to top button */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium shadow-xl whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
