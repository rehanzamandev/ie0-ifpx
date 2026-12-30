import { useMemo, useState } from 'react';
import { ArrowRight, Calculator, CheckCircle2, Circle, RotateCcw, Terminal } from 'lucide-react';
import { QUIZ_QUESTIONS, ROADMAP_LESSONS } from '../../data/academy';
import { SectionId } from '../../types';

interface RoadmapAndLabSectionProps {
  completedIds: string[];
  onToggleLesson: (id: string) => void;
  onResetProgress: () => void;
  onNavigate: (section: SectionId) => void;
}

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return (((nums[0] << 24) >>> 0) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

export function RoadmapAndLabSection({
  completedIds,
  onToggleLesson,
  onResetProgress,
  onNavigate,
}: RoadmapAndLabSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [ipInput, setIpInput] = useState('192.168.10.14');
  const [cidr, setCidr] = useState(24);

  // Practice Lab Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const levels: ('Beginner' | 'Intermediate' | 'Advanced')[] = ['Beginner', 'Intermediate', 'Advanced'];

  const totalPct = Math.round((completedIds.length / ROADMAP_LESSONS.length) * 100);

  const subnetInfo = useMemo(() => {
    const val = ipToInt(ipInput);
    if (val === null) return null;
    const mask = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const network = (val & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const totalAddrs = 2 ** (32 - cidr);
    const usableHosts = cidr >= 31 ? 0 : totalAddrs - 2;
    return {
      mask: intToIp(mask),
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      firstUsable: cidr >= 31 ? 'N/A' : intToIp(network + 1),
      lastUsable: cidr >= 31 ? 'N/A' : intToIp(broadcast - 1),
      totalAddrs,
      usableHosts,
    };
  }, [ipInput, cidr]);

  const currentQ = QUIZ_QUESTIONS[qIndex];
  const chosenAnswer = answers[currentQ.id];
  const correctTotal = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="border-b border-slate-200 dark:border-slate-800/80">
      {/* Learning Roadmap */}
      <section id="roadmap" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Section 06 · Structured Curriculum</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Beginner to Advanced Learning Roadmap
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Track your study progress across all three stages. Checkboxes save privately inside your browser storage.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-500 dark:text-slate-400">Overall Completion</p>
              <p className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
                {totalPct}% <span className="text-sm font-normal text-slate-500">({completedIds.length}/{ROADMAP_LESSONS.length})</span>
              </p>
            </div>
            {completedIds.length > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-cyan-500 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Level Progress Cards & Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {levels.map((lvl) => {
            const list = ROADMAP_LESSONS.filter((l) => l.level === lvl);
            const done = list.filter((l) => completedIds.includes(l.id)).length;
            const pct = Math.round((done / list.length) * 100);
            const active = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`text-left rounded-xl border p-5 transition-all space-y-3 cursor-pointer ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/8'
                    : 'border-slate-200 dark:border-slate-800 glass-panel hover:border-cyan-500/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900 dark:text-white">{lvl}</span>
                  <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400 tabular-nums">
                    {done}/{list.length} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full transition-[width] duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Level Lesson Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROADMAP_LESSONS.filter((l) => l.level === selectedLevel).map((lesson) => {
            const done = completedIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className={`rounded-xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/5'
                    : 'border-slate-200 dark:border-slate-800 glass-panel'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {lesson.level} · Est. {lesson.duration}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleLesson(lesson.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                        done ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 hover:text-cyan-500'
                      }`}
                      aria-label={done ? `Mark ${lesson.title} incomplete` : `Mark ${lesson.title} complete`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      {done ? 'Done' : 'Mark'}
                    </button>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{lesson.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{lesson.summary}</p>
                  <ul className="space-y-1 text-xs text-slate-500 dark:text-slate-400 list-disc pl-4">
                    {lesson.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(lesson.targetSection)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline self-start cursor-pointer"
                >
                  Study related section <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Practice Lab */}
      <section id="lab" className="bg-slate-100/70 dark:bg-[#070c1b] border-t border-slate-200 dark:border-slate-800/80 scroll-mt-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-medium">Safe Interactive Sandbox</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Practice Lab
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Reinforce defensive judgment and networking math locally—zero risk, zero external targets.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Scenario Quiz */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  Scenario {qIndex + 1} of {QUIZ_QUESTIONS.length} · {currentQ.domain}
                </p>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  Score: {correctTotal}/{QUIZ_QUESTIONS.length}
                </p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{currentQ.scenario}</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{currentQ.question}</h3>

              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const selected = chosenAnswer === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  const answered = chosenAnswer !== undefined;
                  let cls = 'border-slate-200 dark:border-slate-700 hover:border-cyan-500/60 text-slate-800 dark:text-slate-200';
                  if (answered && isCorrect) cls = 'border-emerald-500 bg-emerald-500/12 text-emerald-800 dark:text-emerald-200';
                  else if (answered && selected && !isCorrect) cls = 'border-rose-500 bg-rose-500/12 text-rose-800 dark:text-rose-200';

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chosenAnswer !== undefined && (
                <div className="rounded-lg bg-slate-100 dark:bg-slate-900 p-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">
                    {chosenAnswer === currentQ.correctIndex ? 'Correct! ' : 'Not quite. '}
                  </strong>
                  {currentQ.explanation}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex gap-1.5">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setQIndex(idx)}
                      className={`w-7 h-7 rounded-md text-xs font-mono cursor-pointer ${
                        qIndex === idx
                          ? 'bg-cyan-600 text-white'
                          : answers[q.id] === q.correctIndex
                          ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setQIndex((prev) => (prev + 1) % QUIZ_QUESTIONS.length)}
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  Next Scenario
                </button>
              </div>
            </div>

            {/* Interactive IPv4 Subnet / CIDR Calculator */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400">
                <Calculator className="w-4 h-4" />
                <span className="text-xs font-medium">Interactive Utility</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">IPv4 Subnet &amp; CIDR Explorer</h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="ip-input" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
                    IPv4 Address
                  </label>
                  <input
                    id="ip-input"
                    type="text"
                    value={ipInput}
                    onChange={(e) => setIpInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070d1d] font-mono text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="cidr-range" className="font-medium text-slate-600 dark:text-slate-300">
                      Prefix Length (CIDR)
                    </label>
                    <span className="font-mono font-semibold text-cyan-700 dark:text-cyan-400 tabular-nums">/{cidr}</span>
                  </div>
                  <input
                    id="cidr-range"
                    type="range"
                    min={8}
                    max={30}
                    value={cidr}
                    onChange={(e) => setCidr(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                {subnetInfo ? (
                  <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 text-xs">
                    {[
                      ['Subnet Mask', subnetInfo.mask],
                      ['Network Address', `${subnetInfo.network}/${cidr}`],
                      ['First Usable Host', subnetInfo.firstUsable],
                      ['Last Usable Host', subnetInfo.lastUsable],
                      ['Broadcast Address', subnetInfo.broadcast],
                      ['Usable Host Count', subnetInfo.usableHosts.toLocaleString()],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between py-2.5 gap-3">
                        <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                        <dd className="font-mono font-medium text-slate-900 dark:text-white tabular-nums">{v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    Enter a valid IPv4 address (four numbers between 0 and 255 separated by dots).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
