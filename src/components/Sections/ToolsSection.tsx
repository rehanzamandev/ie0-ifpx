import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Bookmark, ExternalLink, KeyRound, ShieldAlert } from 'lucide-react';
import { TOOL_CATEGORIES, TOOLS_DATA } from '../../data/tools';
import { BookmarkItem } from '../../types';

interface ToolsSectionProps {
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
  externalCategory?: string;
}

function analyzePassword(pwd: string) {
  if (!pwd) return { score: 0, label: 'Enter an example password', entropy: 0, tips: ['Try a 4-word passphrase like "river-lantern-cedar-orbit".'] };
  let charset = 0;
  if (/[a-z]/.test(pwd)) charset += 26;
  if (/[A-Z]/.test(pwd)) charset += 26;
  if (/[0-9]/.test(pwd)) charset += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) charset += 32;
  const entropy = Math.round(pwd.length * Math.log2(Math.max(charset, 1)));
  const tips: string[] = [];
  if (pwd.length < 12) tips.push('Increase length to at least 14+ characters.');
  if (!/[A-Z]/.test(pwd)) tips.push('Add uppercase letters or mix word capitalization.');
  if (!/[0-9]/.test(pwd)) tips.push('Include numbers unpredictably.');
  if (!/[^a-zA-Z0-9]/.test(pwd)) tips.push('Add symbols or hyphens between words.');
  if (/password|123456|qwerty|admin|letmein/i.test(pwd)) tips.push('Avoid common dictionary patterns and predictable sequences.');
  if (tips.length === 0) tips.push('Great baseline structure—store uniquely inside a password manager and enable MFA.');

  const penalized = /password|123456|qwerty|admin/i.test(pwd) ? Math.min(entropy, 28) : entropy;
  let score = 1;
  let label = 'Weak';
  if (penalized >= 80) { score = 4; label = 'Very Strong'; }
  else if (penalized >= 60) { score = 3; label = 'Strong'; }
  else if (penalized >= 40) { score = 2; label = 'Moderate'; }

  return { score, label, entropy: penalized, tips };
}

export function ToolsSection({ bookmarks, onToggleBookmark, externalCategory }: ToolsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [samplePwd, setSamplePwd] = useState('');

  useEffect(() => {
    if (externalCategory) {
      setSelectedCategory(externalCategory);
    }
  }, [externalCategory]);

  const filteredTools = useMemo(
    () => TOOLS_DATA.filter((t) => selectedCategory === 'All' || t.category === selectedCategory),
    [selectedCategory]
  );

  const pwdStats = useMemo(() => analyzePassword(samplePwd), [samplePwd]);

  const barColors = ['', 'bg-rose-500', 'bg-amber-500', 'bg-sky-500', 'bg-emerald-500'];

  return (
    <section id="tools" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10 border-b border-slate-200 dark:border-slate-800/80 scroll-mt-20">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Section 04 · Tools Directory</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Ethical Hacking &amp; Security Tools Directory
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Curated educational profiles for defensive analysis, authorized lab practice, monitoring, digital forensics, and security research. No offensive attack instructions are provided.
        </p>
      </div>

      <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p>
          <strong>Authorized Use Only:</strong> Never use scanning, proxy, or capture utilities on networks, websites, or accounts without explicit written owner permission. Practice strictly inside isolated home labs.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {['All', ...TOOL_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTools.map((tool) => {
          const saved = bookmarks.some((b) => b.id === tool.id);
          return (
            <article
              key={tool.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 flex flex-col justify-between gap-5 hover:border-cyan-500/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">{tool.category}</p>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{tool.name}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{tool.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark({ id: tool.id, title: tool.name, category: 'Tools', section: 'tools' })}
                    className={`p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer shrink-0 ${
                      saved ? 'text-violet-500' : 'text-slate-400 hover:text-violet-500'
                    }`}
                    aria-label={`Bookmark ${tool.name}`}
                  >
                    <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{tool.whatIsIt}</p>

                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <p><strong className="text-slate-900 dark:text-white">Main Purpose:</strong> {tool.mainPurpose}</p>
                  <p><strong className="text-slate-900 dark:text-white">Beginner View:</strong> {tool.beginnerExplanation}</p>
                </div>

                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {tool.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-200">OS:</span> {tool.os.join(' · ')}
                </p>
                <div className="flex items-start gap-2 text-[11px] text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{tool.legalWarning}</span>
                </div>
                {tool.isInteractiveChecker ? (
                  <a
                    href="#password-lab"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    Jump to built-in checker ↓
                  </a>
                ) : (
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                  >
                    Official Website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Built-in Password Strength Educational Checker */}
      <div id="password-lab" className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
            <KeyRound className="w-4 h-4" />
            <span className="text-xs font-medium">Interactive Educational Tool</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Local Password Strength Checker</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Runs 100% locally in your browser memory—nothing is ever sent or saved. Test a <strong>made-up sample</strong> passphrase to see how length expands estimated entropy in bits.
          </p>
        </div>
        <div className="lg:col-span-7 space-y-4">
          <input
            type="text"
            value={samplePwd}
            onChange={(e) => setSamplePwd(e.target.value)}
            placeholder="Try a fake example: river-lantern-cedar-42!"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#070d1d] font-mono text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
            aria-label="Sample password to analyze locally"
          />
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-slate-700 dark:text-slate-200">Strength: {pwdStats.label}</span>
              <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                ~{pwdStats.entropy} bits entropy · {samplePwd.length} chars
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 h-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`rounded-full transition-colors ${
                    pwdStats.score >= step ? barColors[pwdStats.score] : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
            {pwdStats.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
