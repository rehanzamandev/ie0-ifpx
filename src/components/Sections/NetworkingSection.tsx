import { useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Globe, Layers, Network } from 'lucide-react';
import { NETWORKING_TOPICS, OSI_LAYERS, OSI_TCPIP_COMPARISON, WAN_DEEP_DIVE } from '../../data/networking';
import { BookmarkItem, NetworkingTopic } from '../../types';
import { ALL_DIAGRAMS, DiagramKind, StaticArchitectureDiagram, WanFlowDiagram } from '../NetworkDiagrams';

interface NetworkingSectionProps {
  bookmarks: BookmarkItem[];
  onToggleBookmark: (item: BookmarkItem) => void;
  onCopy: (text: string) => void;
}

const WAN_VISUAL = '/src/assets/images/wan_architecture_visual_1798648902050.jpg';

const CATEGORIES: ('All' | NetworkingTopic['category'])[] = [
  'All',
  'Fundamentals',
  'Network Types',
  'Addressing',
  'Hardware',
  'Protocols & Models',
];

export function NetworkingSection({ bookmarks, onToggleBookmark, onCopy }: NetworkingSectionProps) {
  const [category, setCategory] = useState<'All' | NetworkingTopic['category']>('All');
  const [activeDiagram, setActiveDiagram] = useState<DiagramKind>('wan');
  const [activeLayer, setActiveLayer] = useState<number>(7);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleTopics = useMemo(
    () => NETWORKING_TOPICS.filter((t) => category === 'All' || t.category === category),
    [category]
  );

  const selectedOsi = OSI_LAYERS.find((l) => l.layer === activeLayer) ?? OSI_LAYERS[0];

  const handleCopy = (id: string, text: string) => {
    onCopy(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="border-b border-slate-200 dark:border-slate-800/80">
      {/* 35 Networking Topics */}
      <section id="networking" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Section 03 · Complete Networking Academy</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              35 Essential Networking Lessons
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Master how computers connect, address, switch, route, and protect data across LANs, MANs, WANs, and the global Internet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800/70 w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-white dark:bg-slate-950 text-cyan-700 dark:text-cyan-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleTopics.map((topic) => {
            const saved = bookmarks.some((b) => b.id === topic.id);
            return (
              <article
                key={topic.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-5 flex flex-col justify-between gap-4 hover:border-cyan-500/50 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400 tabular-nums">
                      Lesson {String(topic.number).padStart(2, '0')} · {topic.category}
                    </p>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(topic.id, `${topic.title}: ${topic.summary}`)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-cyan-500 cursor-pointer"
                        title="Copy lesson summary"
                        aria-label={`Copy ${topic.title}`}
                      >
                        {copiedId === topic.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark({ id: topic.id, title: topic.title, category: 'Networking', section: 'networking' })}
                        className={`p-1.5 rounded-md cursor-pointer ${saved ? 'text-violet-500' : 'text-slate-400 hover:text-violet-500'}`}
                        title={saved ? 'Remove bookmark' : 'Bookmark lesson'}
                        aria-label={`Bookmark ${topic.title}`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{topic.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{topic.summary}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{topic.details}</p>
                </div>
                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 space-y-1 text-xs">
                  <p className="text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Example:</span> {topic.example}
                  </p>
                  <p className="text-cyan-700 dark:text-cyan-400">{topic.keyTakeaway}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* All 10 Interactive SVG Networking Visual Diagrams */}
        <div className="pt-8 space-y-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-violet-700 dark:text-violet-400">
              <Network className="w-4 h-4" />
              <span className="text-xs font-medium">Interactive Visual Library</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              10 Networking Architecture Diagrams
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Switch between interactive topologies, packet-flow diagrams, DNS resolution traces, and the DHCP DORA cycle.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_DIAGRAMS.map((d) => (
              <button
                key={d.kind}
                type="button"
                onClick={() => setActiveDiagram(d.kind)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeDiagram === d.kind
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {d.title}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-5 sm:p-6 space-y-4">
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">
                {ALL_DIAGRAMS.find((d) => d.kind === activeDiagram)?.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {ALL_DIAGRAMS.find((d) => d.kind === activeDiagram)?.subtitle}
              </p>
            </div>
            <StaticArchitectureDiagram kind={activeDiagram} />
          </div>
        </div>
      </section>

      {/* SPECIAL DEEP LEARNING: WHAT IS WAN? */}
      <section id="wan" className="bg-slate-100/70 dark:bg-[#070c1b] border-y border-slate-200 dark:border-slate-800/80 scroll-mt-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
                <Globe className="w-4 h-4" />
                <span className="text-xs font-medium">Special Deep Learning Lesson</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                What is WAN? ({WAN_DEEP_DIVE.fullForm})
              </h2>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {WAN_DEEP_DIVE.intro}
              </p>
              <div className="space-y-2 pt-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Why Do We Use WAN?</h3>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {WAN_DEEP_DIVE.whyWeUse.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950">
                <img
                  src={WAN_VISUAL}
                  alt="Isometric global Wide Area Network connecting campuses via luminous cyan and indigo fiber routing paths"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Interactive Required Diagram */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              WAN Architecture Flow: Office A → Router → ISP → WAN → Router → Office B
            </h3>
            <WanFlowDiagram />
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-4xl">
              <strong>How WAN Works End-to-End:</strong> {WAN_DEEP_DIVE.howItWorks}
            </p>
          </div>

          {/* Components, Technologies & Protocols */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-6 space-y-3">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">WAN Components</h4>
              <ul className="space-y-3 text-sm">
                {WAN_DEEP_DIVE.components.map((c) => (
                  <li key={c.name}>
                    <p className="font-semibold text-slate-900 dark:text-white">{c.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{c.role}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-6 space-y-3">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">WAN Technologies</h4>
              <ul className="space-y-3 text-sm">
                {WAN_DEEP_DIVE.technologies.map((t) => (
                  <li key={t.name}>
                    <p className="font-semibold text-slate-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{t.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-6 space-y-4">
              <div className="space-y-2.5">
                <h4 className="text-lg font-semibold text-slate-900 dark:text-white">WAN Protocols</h4>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {WAN_DEEP_DIVE.protocols.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <h5 className="text-sm font-semibold text-slate-900 dark:text-white">WAN Connectivity Topologies</h5>
                {WAN_DEEP_DIVE.connectivityTopologies.map((ct) => (
                  <p key={ct.name} className="text-xs text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">{ct.name}:</strong> {ct.detail}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison Tables: WAN vs LAN & WAN vs MAN */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327]">
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white">WAN vs LAN</h4>
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-2.5">Feature</th>
                    <th className="px-4 py-2.5">LAN</th>
                    <th className="px-4 py-2.5">WAN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {WAN_DEEP_DIVE.wanVsLan.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">{row.aspect}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.lan}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.wan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327]">
              <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <h4 className="font-semibold text-slate-900 dark:text-white">WAN vs MAN</h4>
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-2.5">Feature</th>
                    <th className="px-4 py-2.5">MAN</th>
                    <th className="px-4 py-2.5">WAN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {WAN_DEEP_DIVE.wanVsMan.map((row) => (
                    <tr key={row.aspect}>
                      <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">{row.aspect}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.man}</td>
                      <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">{row.wan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Real-world Sector Examples */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">How Real Organizations Use WAN</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WAN_DEEP_DIVE.realWorldExamples.map((ex) => (
                <div key={ex.sector} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-5 space-y-2">
                  <h4 className="font-semibold text-cyan-700 dark:text-cyan-400 text-sm">{ex.sector}</h4>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">{ex.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Advantages / Disadvantages / Security / Troubleshooting */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 space-y-2">
              <h4 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Advantages of WAN</h4>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-4">
                {WAN_DEEP_DIVE.advantages.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-2">
              <h4 className="text-sm font-semibold text-amber-700 dark:text-amber-400">Disadvantages of WAN</h4>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-4">
                {WAN_DEEP_DIVE.disadvantages.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-5 space-y-2">
              <h4 className="text-sm font-semibold text-cyan-700 dark:text-cyan-400">WAN Security</h4>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-4">
                {WAN_DEEP_DIVE.securityPractices.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-5 space-y-2">
              <h4 className="text-sm font-semibold text-violet-700 dark:text-violet-400">WAN Troubleshooting</h4>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                {WAN_DEEP_DIVE.troubleshootingSteps.map((st) => <li key={st}>{st}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* OSI 7 LAYERS & TCP/IP MODEL */}
      <section id="osi" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-10 scroll-mt-20">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
            <Layers className="w-4 h-4" />
            <span className="text-xs font-medium">Networking Models</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            The 7 OSI Layers &amp; TCP/IP Comparison
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Select any OSI layer below to inspect its exact purpose, core functions, protocols, real examples, and security considerations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Layer Selector Stack */}
          <div className="lg:col-span-5 space-y-2">
            {OSI_LAYERS.map((layer) => {
              const active = layer.layer === activeLayer;
              return (
                <button
                  key={layer.layer}
                  type="button"
                  onClick={() => setActiveLayer(layer.layer)}
                  className={`w-full text-left rounded-xl border px-4 py-3.5 transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    active
                      ? `bg-gradient-to-r ${layer.accentClass} shadow-sm`
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] hover:border-cyan-500/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold tabular-nums w-6">L{layer.layer}</span>
                    <div>
                      <p className="font-semibold text-sm text-slate-900 dark:text-white">{layer.name} Layer</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">TCP/IP: {layer.tcpIpMapping}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{layer.pdu}</span>
                </button>
              );
            })}
          </div>

          {/* Layer Detail Inspector */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                Layer {selectedOsi.layer} · PDU: {selectedOsi.pdu} · Maps to TCP/IP {selectedOsi.tcpIpMapping}
              </p>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Layer {selectedOsi.layer} — {selectedOsi.name}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{selectedOsi.purpose}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">Core Functions</h4>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {selectedOsi.functions.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">Real-World Examples</h4>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {selectedOsi.examples.map((e) => <li key={e}>{e}</li>)}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900 dark:text-white">Related Protocols</h4>
                <p className="font-mono text-xs text-cyan-700 dark:text-cyan-300 leading-relaxed">
                  {selectedOsi.protocols.join(' · ')}
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-700 dark:text-amber-400">Security Concerns</h4>
                <ul className="space-y-1.5 text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {selectedOsi.securityConcerns.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* OSI vs TCP/IP Mapping Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-5 py-3 font-semibold text-slate-900 dark:text-white">TCP/IP Model (4 Layers)</th>
                <th className="px-5 py-3 font-semibold text-slate-900 dark:text-white">Equivalent OSI Layers (7 Layers)</th>
                <th className="px-5 py-3 font-semibold text-slate-900 dark:text-white">Key Protocols</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#091124]">
              {OSI_TCPIP_COMPARISON.map((row) => (
                <tr key={row.tcpip}>
                  <td className="px-5 py-3.5 font-semibold text-cyan-700 dark:text-cyan-400">{row.tcpip}</td>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-200">{row.osi}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-500 dark:text-slate-400">{row.protocols}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
