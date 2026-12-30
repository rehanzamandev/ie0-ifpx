import { FormEvent, useState } from 'react';
import { ChevronDown, ChevronUp, Info, Mail, Shield } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/academy';
import { SectionId } from '../../types';

interface AboutContactPrivacySectionProps {
  onNavigate: (section: SectionId) => void;
}

export function AboutContactPrivacySection({ onNavigate }: AboutContactPrivacySectionProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmittedNotice(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Expandable FAQ */}
      <section id="faq" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-8 border-b border-slate-200 dark:border-slate-800/80 scroll-mt-20">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Helpful Answers</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-4xl divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
          {FAQ_ITEMS.map((item) => {
            const open = openFaq === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  aria-expanded={open}
                >
                  <div>
                    <p className="text-xs text-cyan-700 dark:text-cyan-400 mb-1">{item.category}</p>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                      {item.question}
                    </h3>
                  </div>
                  {open ? <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                </button>
                {open && (
                  <p className="pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* About Us & Contact */}
      <section id="about" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16 border-b border-slate-200 dark:border-slate-800/80 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">About CYBER NEXUS</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Structured, Responsible Security Education
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              “CYBER NEXUS is an educational platform designed to help students understand ethical hacking, computer networking and cybersecurity through structured lessons and responsible security research.”
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 text-sm">
              <div className="space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">Mission</h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  Demystify networking and defensive cybersecurity clearly for beginners everywhere without jargon or unsafe shortcuts.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">Vision</h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  Cultivate a global community of ethical defenders who prioritize privacy, law, and resilient architecture.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">Goals</h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed">
                  Pair visual diagrams, A–Z references, honest research guides, and safe self-paced practice labs.
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Feedback UI */}
          <div id="contact" className="lg:col-span-6 scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
                <Mail className="w-4 h-4" />
                <span className="text-xs font-medium">Contact &amp; Feedback</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Share Course Feedback</h3>
            </div>

            <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 flex items-start gap-2.5 text-xs text-sky-900 dark:text-sky-200">
              <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <p>
                <strong>Demo Form Notice:</strong> This website runs strictly in your browser without a mail server backend. Submitting this form displays a local preview confirmation only—it does not transmit messages externally.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="cf-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    id="cf-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => { setName(e.target.value); setSubmittedNotice(false); }}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#070d1d] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label htmlFor="cf-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email (optional)
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.org"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#070d1d] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cf-msg" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Feedback or Topic Request
                </label>
                <textarea
                  id="cf-msg"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => { setMessage(e.target.value); setSubmittedNotice(false); }}
                  placeholder="Suggest a networking diagram or dictionary term..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#070d1d] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Preview Submission
              </button>
              {submittedNotice && (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Local preview confirmed—thank you for your feedback. Remember, no message was transmitted over the network because this app has no live mail backend.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Privacy Policy Summary */}
        <div id="privacy" className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#080f20] p-6 sm:p-8 space-y-3">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Privacy Policy (Local Browser Storage)</h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-4xl">
            CYBER NEXUS respects your privacy completely. This academy does not require registration, set tracking cookies, or send analytics to third parties. Your dark/light theme preference, roadmap completion checkmarks, and bookmarked lessons are saved solely in your browser’s localStorage. The password strength checker and IPv4 subnet calculator execute entirely inside your local browser memory.
          </p>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="bg-slate-100/80 dark:bg-[#04070f] border-t border-slate-200 dark:border-slate-800/80">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-2 font-display font-bold text-slate-900 dark:text-white">
              <Shield className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              CYBER NEXUS
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ethical Hacking &amp; Cyber Security Academy · Educational &amp; defensive purposes only.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
            {[
              ['Ethical Hacking', 'ethical-hacking'],
              ['Dictionary', 'dictionary'],
              ['WAN Lesson', 'wan'],
              ['Tools', 'tools'],
              ['Research', 'research'],
              ['Practice Lab', 'lab'],
              ['Privacy Policy', 'privacy'],
            ].map(([label, sec]) => (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate(sec as SectionId)}
                className="hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
