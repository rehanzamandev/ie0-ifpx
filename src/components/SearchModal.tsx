import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SearchDocument, SectionId } from '../types';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  documents: SearchDocument[];
  onSelectResult: (section: SectionId, queryTitle?: string) => void;
}

const SUGGESTIONS = ['WAN', 'LAN', 'DNS', 'Firewall', 'Nmap', 'OSI', 'Cyber Security', 'Zero Trust', 'DHCP', 'Encryption'];

function highlightText(text: string, query: string) {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(regex);
  const qLower = q.toLowerCase();
  return parts.map((part, idx) =>
    part.toLowerCase() === qLower ? (
      <mark key={idx} className="bg-cyan-400/30 dark:bg-cyan-400/25 text-inherit rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function SearchModal({ open, onClose, documents, onSelectResult }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const categories = useMemo(() => {
    const unique = new Set(documents.map((d) => d.category));
    return ['All', ...Array.from(unique)];
  }, [documents]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents
      .filter((doc) => categoryFilter === 'All' || doc.category === categoryFilter)
      .map((doc) => {
        if (!q) return { doc, score: 0 };
        const titleLower = doc.title.toLowerCase();
        const snippetLower = doc.snippet.toLowerCase();
        const bodyLower = doc.body.toLowerCase();
        const kwMatch = doc.keywords.some((k) => k.toLowerCase().includes(q));
        let score = 0;
        if (titleLower === q) score += 100;
        else if (titleLower.includes(q)) score += 60;
        if (kwMatch) score += 25;
        if (snippetLower.includes(q)) score += 20;
        if (bodyLower.includes(q)) score += 10;
        return { doc, score };
      })
      .filter((entry) => (!q ? true : entry.score > 0))
      .sort((a, b) => b.score - a.score)
      .slice(0, 18)
      .map((e) => e.doc);
  }, [documents, query, categoryFilter]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4">
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search CYBER NEXUS"
        className="relative w-full max-w-3xl max-h-[82vh] rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0a1226] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-4 sm:px-5 h-16 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <Search className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search WAN, LAN, IP Address, DNS, Ethical Hacking..."
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="px-2.5 py-1 rounded-md text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Suggestions & Filters */}
        <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800/80 space-y-2.5 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {!query && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Suggestions:</span>
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="text-cyan-700 dark:text-cyan-400 hover:underline font-medium cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Results */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-2.5">
          {results.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                No matching topics found for "{query}"
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Try broader terms like WAN, LAN, DNS, Firewall, Nmap, OSI, or Cryptography.
              </p>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 tabular-nums">
                Showing {results.length} {results.length === 1 ? 'result' : 'results'} (instant local search)
              </p>
              {results.map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => {
                    onSelectResult(doc.section, doc.title);
                    onClose();
                  }}
                  className="w-full text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#0e172f]/70 hover:border-cyan-500/60 p-4 flex items-start justify-between gap-4 transition-colors cursor-pointer group"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      {doc.category}
                    </p>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {highlightText(doc.title, query)}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {highlightText(doc.snippet, query)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-500 shrink-0 mt-1" />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
