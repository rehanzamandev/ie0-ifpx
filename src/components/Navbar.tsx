import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Menu,
  Moon,
  MoreVertical,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import { SectionId, ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigate: (section: SectionId, toolsFilter?: string) => void;
  activeSection: SectionId;
  readingProgress: number;
  bookmarkCount: number;
  onOpenBookmarks: () => void;
}

const PRIMARY_LINKS: { label: string; section: SectionId }[] = [
  { label: 'Home', section: 'home' },
  { label: 'Learn', section: 'roadmap' },
  { label: 'Networking', section: 'networking' },
  { label: 'Cyber Security', section: 'ethical-hacking' },
  { label: 'Research', section: 'research' },
  { label: 'Tools', section: 'tools' },
  { label: 'About', section: 'about' },
];

const THREE_DOT_ITEMS: { label: string; section: SectionId; filter?: string }[] = [
  { label: 'All Tools', section: 'tools', filter: 'All' },
  { label: 'Networking Tools', section: 'tools', filter: 'Network Analysis' },
  { label: 'Security Tools', section: 'tools', filter: 'Security Monitoring' },
  { label: 'Learning Resources', section: 'roadmap' },
  { label: 'Research Center', section: 'research' },
  { label: 'Cyber Glossary', section: 'dictionary' },
  { label: 'Practice Lab', section: 'lab' },
  { label: 'Privacy Policy', section: 'privacy' },
  { label: 'About Us', section: 'about' },
  { label: 'Contact', section: 'contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
  activeSection,
  readingProgress,
  bookmarkCount,
  onOpenBookmarks,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleSelect = (section: SectionId, filter?: string) => {
    setMenuOpen(false);
    setMobileOpen(false);
    onNavigate(section, filter);
  };

  return (
    <>
      <header className="sticky top-0 z-40 glass-panel border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Zone */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="inline-flex items-center gap-2.5 text-slate-900 dark:text-white font-display font-bold tracking-tight text-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-md"
            aria-label="CYBER NEXUS Home"
          >
            <Shield className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <span>CYBER NEXUS</span>
          </button>

          {/* Desktop Primary Nav */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {PRIMARY_LINKS.map((item) => {
              const isActive =
                activeSection === item.section ||
                (item.section === 'networking' && (activeSection === 'wan' || activeSection === 'osi'));
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSelect(item.section)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-cyan-700 dark:text-cyan-300'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label="Search academy"
              title="Search (Ctrl+K)"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenBookmarks}
              className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label={`Saved bookmarks (${bookmarkCount})`}
              title="Saved bookmarks"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarkCount > 0 && (
                <span className="absolute top-1.5 right-1.5 text-[9px] font-mono font-bold text-cyan-600 dark:text-cyan-400 leading-none">
                  {bookmarkCount > 9 ? '9+' : bookmarkCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Three-dot dropdown menu */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-300 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                aria-label="More sections menu"
                aria-expanded={menuOpen}
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-[#0b1328]/95 backdrop-blur-xl shadow-2xl py-2 z-50"
                >
                  {THREE_DOT_ITEMS.map((item, idx) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelect(item.section, item.filter)}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums w-4">
                        {idx + 1}.
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile sidebar button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
              aria-label="Open navigation sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reading progress indicator bar */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 transition-[width] duration-150 ease-out"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      </header>

      {/* Collapsible Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="relative w-80 max-w-[85vw] h-full bg-white dark:bg-[#080f21] border-r border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-y-auto"
            aria-label="Mobile navigation sidebar"
          >
            <div className="flex items-center justify-between px-5 h-16 border-b border-slate-200 dark:border-slate-800">
              <span className="inline-flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
                <Shield className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                CYBER NEXUS
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-6">
              <div>
                <p className="px-3 mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Core Academy
                </p>
                <div className="space-y-1">
                  {PRIMARY_LINKS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleSelect(item.section)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        activeSection === item.section
                          ? 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleSelect('wan')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer"
                  >
                    Deep Learning: WAN
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelect('osi')}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer"
                  >
                    OSI &amp; TCP/IP Models
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
                <p className="px-3 mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Quick Access
                </p>
                <div className="space-y-1">
                  {THREE_DOT_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleSelect(item.section, item.filter)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
