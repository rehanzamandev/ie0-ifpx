import { useMemo, useState } from 'react';
import { Bookmark, Check, ChevronDown, ChevronUp, Copy, Search } from 'lucide-react';
import { ALPHABET, DICTIONARY_DATA } from '../../data/dictionary';
import { BookmarkItem } from '../../types';
import { StaticArchitectureDiagram } from '../NetworkDiagrams';

interface DictionarySectionProps {
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
  onCopy: (text: string) => void;
  initialFilter?: string;
}

export function DictionarySection({ bookmarks, onToggleBookmark, onCopy, initialFilter }: DictionarySectionProps) {
  const [selectedLetter, setSelectedLetter] = useState<string>('A');
  const [searchText, setSearchText] = useState(initialFilter ?? '');
  const [expandedId, setExpandedId] = useState<string | null>(DICTIONARY_DATA[0]?.id ?? null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return DICTIONARY_DATA.filter((item) => {
      if (q) {
        return (
          item.term.toLowerCase().includes(q) ||
          item.shortDef.toLowerCase().includes(q) ||
          item.relatedTopics.some((r) => r.toLowerCase().includes(q))
        );
      }
      return selectedLetter === 'ALL' ? true : item.letter === selectedLetter;
    });
  }, [selectedLetter, searchText]);

  const handleCopyTerm = (id: string, term: string, def: string) => {
    onCopy(`${term}: ${def}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const isSaved = (id: string) => bookmarks.some((b) => b.id === id);

  return (
    <section id="dictionary" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8 border-b border-slate-200 dark:border-slate-800/80 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Section 02 · Cyber Glossary</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            A to Z Ethical Hacking Dictionary
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Every entry explains what it is, why it is used, how it works conceptually, real-world examples, advantages, disadvantages, security precautions, and related concepts.
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Filter dictionary terms..."
            className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0b1327] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Alphabet Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5 pb-1">
        <button
          type="button"
          onClick={() => { setSearchText(''); setSelectedLetter('ALL'); }}
          className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            selectedLetter === 'ALL' && !searchText
              ? 'bg-cyan-600 text-white'
              : 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
          }`}
        >
          All ({DICTIONARY_DATA.length})
        </button>
        {ALPHABET.map((letter) => {
          const active = selectedLetter === letter && !searchText;
          return (
            <button
              key={letter}
              type="button"
              onClick={() => { setSearchText(''); setSelectedLetter(letter); }}
              className={`w-8 h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-200/70 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
              aria-label={`Show terms starting with ${letter}`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {/* Terms Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-2">
          <p className="font-semibold text-slate-900 dark:text-white">No dictionary terms match "{searchText}".</p>
          <button
            type="button"
            onClick={() => setSearchText('')}
            className="text-sm text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
          >
            Reset dictionary filter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const open = expandedId === item.id;
            const saved = isSaved(item.id);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel overflow-hidden transition-colors"
              >
                <div className="flex items-start justify-between gap-4 p-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(open ? null : item.id)}
                    className="flex-1 text-left space-y-1 cursor-pointer group"
                    aria-expanded={open}
                  >
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                      Letter {item.letter} · {item.relatedTopics.slice(0, 2).join(' · ')}
                    </p>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {item.term}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{item.shortDef}</p>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyTerm(item.id, item.term, item.shortDef)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                      title="Copy term definition"
                      aria-label={`Copy definition for ${item.term}`}
                    >
                      {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark({ id: item.id, title: item.term, category: 'Dictionary', section: 'dictionary' })}
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer ${
                        saved ? 'text-violet-600 dark:text-violet-400' : 'text-slate-500 hover:text-violet-500'
                      }`}
                      title={saved ? 'Remove bookmark' : 'Bookmark term'}
                      aria-label={saved ? `Remove bookmark for ${item.term}` : `Bookmark ${item.term}`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedId(open ? null : item.id)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                      aria-label={open ? 'Collapse entry' : 'Expand entry'}
                    >
                      {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {open && (
                  <div className="border-t border-slate-200 dark:border-slate-800 px-5 pb-6 pt-5 space-y-5 bg-slate-50/70 dark:bg-[#080f20]/60">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
                      <div className="space-y-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">What is it?</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.whatIsIt}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">Why is it used?</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.whyUsed}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">How does it work?</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.howItWorks}</p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-semibold text-slate-900 dark:text-white">Real-World Example</h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.realWorldExample}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm pt-2 border-t border-slate-200/80 dark:border-slate-800/80">
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-emerald-700 dark:text-emerald-400">Advantages</h4>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4">
                          {item.advantages.map((a) => <li key={a}>{a}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-amber-700 dark:text-amber-400">Disadvantages</h4>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4">
                          {item.disadvantages.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                      </div>
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-cyan-700 dark:text-cyan-400">Security Precautions</h4>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4">
                          {item.securityPrecautions.map((p) => <li key={p}>{p}</li>)}
                        </ul>
                      </div>
                    </div>

                    {item.diagramKind && (
                      <div className="pt-2">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Interactive Concept Diagram</p>
                        <StaticArchitectureDiagram kind={item.diagramKind} />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-200">Related topics:</span>
                      <span>{item.relatedTopics.join(' · ')}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
