import { useState } from 'react';
import { Play, RotateCcw, SkipForward } from 'lucide-react';

export type DiagramKind =
  | 'wan'
  | 'lan'
  | 'man'
  | 'osi'
  | 'tcpip'
  | 'client-server'
  | 'router-switch'
  | 'internet'
  | 'dns'
  | 'dhcp';

const WAN_NODES = [
  {
    id: 'office-a',
    label: 'Office A (LAN)',
    sub: '192.168.10.0/24',
    x: 78,
    color: '#0ea5e9',
    role: 'Local Branch Network A',
    detail: 'Employee laptops, printers, and switches inside Branch Office A. They communicate at gigabit speed internally before sending remote traffic toward the local edge router.',
  },
  {
    id: 'router-a',
    label: 'Edge Router A',
    sub: 'Gateway + VPN',
    x: 215,
    color: '#38bdf8',
    role: 'Customer Premises Equipment (CPE)',
    detail: 'Separates Office A’s private LAN from the external carrier network. Performs NAT, firewall inspection, and wraps branch-to-branch traffic inside encrypted IPsec or WireGuard tunnels.',
  },
  {
    id: 'isp-a',
    label: 'ISP Network',
    sub: 'Local Loop / PE',
    x: 358,
    color: '#6366f1',
    role: 'Regional Service Provider',
    detail: 'The demarcation point and fiber "last mile" connecting Office A’s premises to the telecom carrier’s nearest regional aggregation router.',
  },
  {
    id: 'wan-core',
    label: 'WAN Backbone',
    sub: 'Fiber / MPLS / SD-WAN',
    x: 502,
    color: '#8b5cf6',
    role: 'Long-Distance Transit Cloud',
    detail: 'High-capacity terrestrial and subsea fiber links routing traffic between cities or continents using BGP/MPLS switching with redundant failover paths.',
  },
  {
    id: 'router-b',
    label: 'Edge Router B',
    sub: 'Gateway + Firewall',
    x: 645,
    color: '#38bdf8',
    role: 'Remote Branch Gateway',
    detail: 'Receives the encrypted WAN packet from Office B’s ISP handoff, decrypts and validates firewall rules, then forwards it strictly onto Office B’s private LAN.',
  },
  {
    id: 'office-b',
    label: 'Office B (LAN)',
    sub: '10.20.0.0/24',
    x: 782,
    color: '#0ea5e9',
    role: 'Local Branch Network B',
    detail: 'Headquarters servers, databases, or branch workstations receiving the data cleanly as if they shared one private enterprise network.',
  },
];

export function WanFlowDiagram() {
  const [selectedId, setSelectedId] = useState<string>('wan-core');
  const active = WAN_NODES.find((n) => n.id === selectedId) ?? WAN_NODES[3];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 860 220" className="min-w-[680px] w-full h-auto" role="img" aria-label="WAN architecture diagram from Office A to Router to ISP Network to WAN Backbone to Router to Office B">
          {/* Connecting flow line */}
          <line x1="90" y1="100" x2="770" y2="100" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="4" />
          <line x1="90" y1="100" x2="770" y2="100" stroke="#38bdf8" strokeWidth="2.5" className="animate-flow-dash" />

          {/* WAN encrypted tunnel highlight */}
          <rect x="200" y="34" width="460" height="132" rx="14" fill="none" stroke="#8b5cf6" strokeOpacity="0.45" strokeDasharray="6 4" strokeWidth="1.5" />
          <text x="430" y="24" textAnchor="middle" className="fill-violet-600 dark:fill-violet-300 text-[11px] font-medium">
            Encrypted IPsec / TLS Tunnel Across Carrier Infrastructure
          </text>

          {/* Nodes */}
          {WAN_NODES.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, 100)`}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer focus:outline-none"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedId(node.id); }}
                aria-label={`Inspect ${node.label}`}
              >
                <rect
                  x="-54"
                  y="-38"
                  width="108"
                  height="76"
                  rx="12"
                  fill={isSelected ? `${node.color}28` : 'transparent'}
                  stroke={isSelected ? node.color : '#64748b'}
                  strokeOpacity={isSelected ? 1 : 0.45}
                  strokeWidth={isSelected ? 2.5 : 1.5}
                />
                <rect
                  x="-49"
                  y="-33"
                  width="98"
                  height="66"
                  rx="9"
                  className="fill-white dark:fill-[#0d162c]"
                />
                <circle cx="0" cy="-12" r="10" fill={`${node.color}30`} stroke={node.color} strokeWidth="1.5" />
                <circle cx="0" cy="-12" r="3.5" fill={node.color} />
                <text x="0" y="13" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
                  {node.label}
                </text>
                <text x="0" y="26" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">
                  {node.sub}
                </text>
              </g>
            );
          })}

          {/* Step arrows below */}
          <text x="430" y="198" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]">
            Click any component above to inspect its exact role in WAN communication
          </text>
        </svg>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
            Selected Component · {active.role}
          </p>
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{active.label}</h4>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-3xl">{active.detail}</p>
        </div>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
          {active.sub}
        </span>
      </div>
    </div>
  );
}

export function LanTopologyDiagram() {
  const [topo, setTopo] = useState<'star' | 'bus' | 'ring' | 'mesh'>('star');
  const info: Record<typeof topo, { title: string; summary: string; pro: string; con: string }> = {
    star: {
      title: 'Star Topology',
      summary: 'Every endpoint connects directly to a central switch. Most widely used layout inside modern homes and offices.',
      pro: 'One broken cable affects only one device.',
      con: 'If the central switch loses power, the local segment goes offline.',
    },
    bus: {
      title: 'Bus Topology',
      summary: 'Legacy design where devices share one single backbone coaxial cable terminated at both ends.',
      pro: 'Minimal cable length for small historic rooms.',
      con: 'One backbone break stops the entire network; collisions degrade speed.',
    },
    ring: {
      title: 'Ring Topology',
      summary: 'Nodes link in a closed loop where frames pass sequentially from neighbor to neighbor.',
      pro: 'Predictable data direction in dual-ring fiber MAN setups.',
      con: 'Single-ring failures disrupt connectivity without backup bypass.',
    },
    mesh: {
      title: 'Mesh Topology',
      summary: 'Critical nodes link directly to multiple peers so traffic automatically reroutes around failed paths.',
      pro: 'Maximum resilience and zero single point of failure.',
      con: 'Highest cabling, port, and configuration cost.',
    },
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800/70 w-fit">
        {(['star', 'bus', 'ring', 'mesh'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopo(t)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              topo === t
                ? 'bg-white dark:bg-slate-950 text-cyan-700 dark:text-cyan-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
          <svg viewBox="0 0 420 200" className="w-full h-auto" role="img" aria-label={`LAN ${topo} topology diagram`}>
            {topo === 'star' && (
              <>
                {[[90, 45], [330, 45], [90, 155], [330, 155]].map(([x, y], i) => (
                  <g key={i}>
                    <line x1="210" y1="100" x2={x} y2={y} stroke="#0ea5e9" strokeWidth="2" className="animate-flow-dash" />
                    <rect x={x - 32} y={y - 16} width="64" height="32" rx="8" className="fill-white dark:fill-[#0d162c]" stroke="#38bdf8" strokeWidth="1.5" />
                    <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">Host {i + 1}</text>
                  </g>
                ))}
                <rect x="166" y="78" width="88" height="44" rx="10" className="fill-cyan-500/15" stroke="#06b6d4" strokeWidth="2" />
                <text x="210" y="104" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-semibold">Switch</text>
              </>
            )}
            {topo === 'bus' && (
              <>
                <line x1="40" y1="100" x2="380" y2="100" stroke="#8b5cf6" strokeWidth="4" />
                <rect x="30" y="92" width="12" height="16" rx="2" fill="#8b5cf6" />
                <rect x="378" y="92" width="12" height="16" rx="2" fill="#8b5cf6" />
                {[90, 170, 250, 330].map((x, i) => {
                  const y = i % 2 === 0 ? 46 : 154;
                  return (
                    <g key={i}>
                      <line x1={x} y1="100" x2={x} y2={y} stroke="#38bdf8" strokeWidth="2" />
                      <rect x={x - 30} y={y - 16} width="60" height="32" rx="8" className="fill-white dark:fill-[#0d162c]" stroke="#38bdf8" strokeWidth="1.5" />
                      <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">PC {i + 1}</text>
                    </g>
                  );
                })}
              </>
            )}
            {topo === 'ring' && (
              <>
                <circle cx="210" cy="100" r="68" fill="none" stroke="#06b6d4" strokeWidth="2.5" className="animate-flow-dash" />
                {[[210, 32], [278, 100], [210, 168], [142, 100]].map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r="22" className="fill-white dark:fill-[#0d162c]" stroke="#38bdf8" strokeWidth="1.8" />
                    <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">N{i + 1}</text>
                  </g>
                ))}
              </>
            )}
            {topo === 'mesh' && (
              <>
                {[[120, 42], [300, 42], [300, 158], [120, 158]].map((a, i, arr) =>
                  arr.slice(i + 1).map((b, j) => (
                    <line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#8b5cf6" strokeOpacity="0.65" strokeWidth="1.8" />
                  ))
                )}
                {[[120, 42], [300, 42], [300, 158], [120, 158]].map(([x, y], i) => (
                  <g key={i}>
                    <rect x={x - 32} y={y - 16} width="64" height="32" rx="8" className="fill-white dark:fill-[#0d162c]" stroke="#06b6d4" strokeWidth="1.8" />
                    <text x={x} y={y + 4} textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[10px] font-medium">Node {i + 1}</text>
                  </g>
                ))}
              </>
            )}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{info[topo].title}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{info[topo].summary}</p>
          <div className="space-y-2 text-xs">
            <p className="text-emerald-700 dark:text-emerald-400">Advantage: {info[topo].pro}</p>
            <p className="text-amber-700 dark:text-amber-400">Limitation: {info[topo].con}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DnsResolutionDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    { label: '1. Client Query', desc: 'Your browser asks the local OS cache: "What is the IP for academy.example?" Since it is not cached, it queries your Recursive Resolver.' },
    { label: '2. Root Server', desc: 'The Recursive Resolver asks a Root Name Server (`.`), which replies: "I do not know the IP, but ask the `.example` TLD server."' },
    { label: '3. TLD Server', desc: 'The `.example` Top-Level Domain server points the resolver toward the authoritative name servers managing `academy.example`.' },
    { label: '4. Authoritative Server', desc: 'The Authoritative DNS server answers with the exact `A` (IPv4) or `AAAA` (IPv6) record—e.g. `203.0.113.42`.' },
    { label: '5. Cached & Returned', desc: 'The resolver caches the answer for its TTL duration and returns the IP to your browser so HTTPS can connect smoothly.' },
  ];

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 760 150" className="min-w-[580px] w-full h-auto" role="img" aria-label="DNS resolution step-by-step diagram">
          {[
            { x: 75, t: 'Browser', s: 'Client' },
            { x: 235, t: 'Resolver', s: 'ISP / DoH' },
            { x: 395, t: 'Root DNS', s: '( . )' },
            { x: 555, t: 'TLD DNS', s: '.org / .com' },
            { x: 690, t: 'Authoritative', s: 'IP Record' },
          ].map((n, idx, arr) => {
            const active =
              (step === 0 && idx <= 1) ||
              (step === 1 && (idx === 1 || idx === 2)) ||
              (step === 2 && (idx === 1 || idx === 3)) ||
              (step === 3 && (idx === 1 || idx === 4)) ||
              (step === 4 && idx <= 1);
            return (
              <g key={n.t}>
                {idx < arr.length - 1 && (
                  <line x1={n.x + 48} y1="75" x2={arr[idx + 1].x - 48} y2="75" stroke={active ? '#06b6d4' : '#64748b'} strokeOpacity={active ? 1 : 0.35} strokeWidth={active ? 2.5 : 1.5} className={active ? 'animate-flow-dash' : ''} />
                )}
                <rect x={n.x - 48} y="42" width="96" height="66" rx="10" className="fill-white dark:fill-[#0d162c]" stroke={active ? '#06b6d4' : '#64748b'} strokeWidth={active ? 2.2 : 1.2} />
                <text x={n.x} y="72" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">{n.t}</text>
                <text x={n.x} y="88" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">{n.s}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(idx)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                step === idx
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((prev) => (prev + 1) % steps.length)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-cyan-600/15 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-600/25 cursor-pointer whitespace-nowrap shrink-0"
          >
            <SkipForward className="w-3.5 h-3.5" /> Next Step
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] p-4">
        <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">{steps[step].label}</p>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{steps[step].desc}</p>
      </div>
    </div>
  );
}

export function DhcpProcessDiagram() {
  const [step, setStep] = useState(0);
  const steps = [
    { key: 'D', title: 'Discover', dir: 'Client → Broadcast', msg: 'A newly connected laptop shouts on the LAN: "Is there any DHCP server available to assign me an IP?"' },
    { key: 'O', title: 'Offer', dir: 'Server → Client', msg: 'The DHCP server proposes an available IP (e.g., 192.168.1.42), subnet mask, default gateway, DNS, and lease duration.' },
    { key: 'R', title: 'Request', dir: 'Client → Server', msg: 'The client politely accepts the offered configuration so no duplicate IP gets assigned elsewhere.' },
    { key: 'A', title: 'Acknowledge', dir: 'Server → Client', msg: 'The DHCP server locks the lease in its table and sends final confirmation. The laptop is now online.' },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {steps.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setStep(idx)}
            className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
              step === idx
                ? 'border-cyan-500 bg-cyan-500/10'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1327] hover:border-cyan-500/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-cyan-600 dark:text-cyan-400">{s.key}</span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">0{idx + 1}</span>
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white mt-1">{s.title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{s.dir}</p>
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-violet-700 dark:text-violet-300">
            Step {step + 1} of 4 · {steps[step].title} ({steps[step].dir})
          </p>
          <p className="text-sm text-slate-700 dark:text-slate-200 mt-1">{steps[step].msg}</p>
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % 4)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-cyan-600 text-white hover:bg-cyan-500 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <Play className="w-3.5 h-3.5" /> Advance DORA
        </button>
      </div>
    </div>
  );
}

export function StaticArchitectureDiagram({ kind }: { kind: DiagramKind }) {
  if (kind === 'wan') return <WanFlowDiagram />;
  if (kind === 'lan') return <LanTopologyDiagram />;
  if (kind === 'dns') return <DnsResolutionDiagram />;
  if (kind === 'dhcp') return <DhcpProcessDiagram />;

  if (kind === 'man') {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 680 210" className="min-w-[540px] w-full h-auto" role="img" aria-label="MAN Metropolitan Area Network architecture diagram">
          <ellipse cx="340" cy="105" rx="190" ry="68" fill="none" stroke="#8b5cf6" strokeWidth="3" className="animate-flow-dash" />
          <text x="340" y="100" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-semibold">City Fiber Ring</text>
          <text x="340" y="118" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">5 – 50 km Metro Coverage</text>
          {[
            { x: 150, y: 105, l: 'City Hall LAN' },
            { x: 340, y: 37, l: 'University Campus' },
            { x: 530, y: 105, l: 'Hospital Branch' },
            { x: 340, y: 173, l: 'Public Library Hub' },
          ].map((b) => (
            <g key={b.l}>
              <rect x={b.x - 62} y={b.y - 20} width="124" height="40" rx="10" className="fill-white dark:fill-[#0d162c]" stroke="#06b6d4" strokeWidth="1.6" />
              <text x={b.x} y={b.y + 4} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-medium">{b.l}</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'client-server') {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 680 180" className="min-w-[540px] w-full h-auto" role="img" aria-label="Client-Server communication diagram">
          <line x1="160" y1="70" x2="500" y2="70" stroke="#0ea5e9" strokeWidth="2.2" className="animate-flow-dash" />
          <line x1="500" y1="112" x2="160" y2="112" stroke="#8b5cf6" strokeWidth="2.2" className="animate-flow-dash" />
          <text x="330" y="58" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[11px] font-medium">HTTPS Request (GET /learn)</text>
          <text x="330" y="132" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[11px] font-medium">Encrypted Response (200 OK · HTML/JSON)</text>
          <rect x="44" y="45" width="120" height="90" rx="12" className="fill-white dark:fill-[#0d162c]" stroke="#0ea5e9" strokeWidth="1.8" />
          <text x="104" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-semibold">Client</text>
          <text x="104" y="104" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Browser / App</text>
          <rect x="516" y="45" width="120" height="90" rx="12" className="fill-white dark:fill-[#0d162c]" stroke="#8b5cf6" strokeWidth="1.8" />
          <text x="576" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-semibold">Server</text>
          <text x="576" y="104" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Port 443 · TLS 1.3</text>
        </svg>
      </div>
    );
  }

  if (kind === 'router-switch') {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 680 185" className="min-w-[540px] w-full h-auto" role="img" aria-label="Router and switch communication diagram">
          <line x1="150" y1="90" x2="290" y2="90" stroke="#06b6d4" strokeWidth="2.2" className="animate-flow-dash" />
          <line x1="390" y1="90" x2="530" y2="90" stroke="#8b5cf6" strokeWidth="2.2" className="animate-flow-dash" />
          <rect x="40" y="55" width="115" height="70" rx="10" className="fill-white dark:fill-[#0d162c]" stroke="#06b6d4" strokeWidth="1.6" />
          <text x="97" y="87" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-semibold">PCs &amp; Wi-Fi</text>
          <text x="97" y="103" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">MAC Frames</text>
          <rect x="285" y="48" width="110" height="84" rx="10" className="fill-cyan-500/10" stroke="#0ea5e9" strokeWidth="1.8" />
          <text x="340" y="82" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-semibold">L2 Switch</text>
          <text x="340" y="99" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Same Subnet</text>
          <text x="340" y="114" textAnchor="middle" className="fill-cyan-700 dark:fill-cyan-300 text-[9px] font-mono">MAC Table</text>
          <rect x="525" y="48" width="115" height="84" rx="10" className="fill-violet-500/10" stroke="#8b5cf6" strokeWidth="1.8" />
          <text x="582" y="82" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[12px] font-semibold">L3 Router</text>
          <text x="582" y="99" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Across Networks</text>
          <text x="582" y="114" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[9px] font-mono">IP Routing Table</text>
        </svg>
      </div>
    );
  }

  if (kind === 'internet') {
    return (
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4">
        <svg viewBox="0 0 680 190" className="min-w-[540px] w-full h-auto" role="img" aria-label="Global Internet architecture diagram">
          <line x1="120" y1="95" x2="560" y2="95" stroke="#38bdf8" strokeWidth="2.4" className="animate-flow-dash" />
          {[
            { x: 95, t: 'Your Device', s: 'Wi-Fi / LAN' },
            { x: 245, t: 'Local ISP', s: 'Modem / Fiber' },
            { x: 395, t: 'IXP & Tier-1', s: 'BGP Backbone' },
            { x: 565, t: 'Origin Server', s: 'Data Center' },
          ].map((item) => (
            <g key={item.t}>
              <rect x={item.x - 58} y="60" width="116" height="70" rx="12" className="fill-white dark:fill-[#0d162c]" stroke="#0ea5e9" strokeWidth="1.6" />
              <text x={item.x} y="92" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[11px] font-semibold">{item.t}</text>
              <text x={item.x} y="108" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px] font-mono">{item.s}</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (kind === 'osi') {
    const layers = ['7. Application', '6. Presentation', '5. Session', '4. Transport', '3. Network', '2. Data Link', '1. Physical'];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4 grid grid-cols-1 gap-1.5">
        {layers.map((l, idx) => (
          <div key={l} className="flex items-center justify-between px-4 py-2 rounded-lg bg-white dark:bg-[#0d162c] border border-slate-200 dark:border-slate-800 text-xs">
            <span className="font-semibold text-slate-900 dark:text-white">{l}</span>
            <span className="font-mono text-cyan-700 dark:text-cyan-400">
              {idx < 3 ? 'Data' : idx === 3 ? 'Segment' : idx === 4 ? 'Packet' : idx === 5 ? 'Frame' : 'Bits'}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // tcpip
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070d1d] p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
      {[
        ['TCP/IP Layer 4 · Application', 'OSI Layers 5, 6, 7 (HTTP, DNS, TLS, SSH)'],
        ['TCP/IP Layer 3 · Transport', 'OSI Layer 4 (TCP, UDP, QUIC)'],
        ['TCP/IP Layer 2 · Internet', 'OSI Layer 3 (IPv4, IPv6, ICMP, BGP)'],
        ['TCP/IP Layer 1 · Network Access', 'OSI Layers 1 & 2 (Ethernet, Wi-Fi, ARP)'],
      ].map(([t, s]) => (
        <div key={t} className="rounded-lg bg-white dark:bg-[#0d162c] border border-slate-200 dark:border-slate-800 p-3.5">
          <p className="font-semibold text-slate-900 dark:text-white">{t}</p>
          <p className="text-slate-500 dark:text-slate-400 mt-1">{s}</p>
        </div>
      ))}
    </div>
  );
}

export const ALL_DIAGRAMS: { kind: DiagramKind; title: string; subtitle: string }[] = [
  { kind: 'wan', title: 'WAN Architecture', subtitle: 'Interactive Office A → ISP → WAN → Office B flow' },
  { kind: 'lan', title: 'LAN Topology', subtitle: 'Interactive Star, Bus, Ring & Mesh switcher' },
  { kind: 'man', title: 'MAN Architecture', subtitle: 'City-wide fiber ring linking campuses' },
  { kind: 'osi', title: 'OSI Seven Layers', subtitle: 'PDU encapsulation from Application to Physical' },
  { kind: 'tcpip', title: 'TCP/IP Model', subtitle: '4-layer Internet stack mapped to OSI' },
  { kind: 'client-server', title: 'Client-Server Model', subtitle: 'Encrypted HTTPS request & response cycle' },
  { kind: 'router-switch', title: 'Router & Switch', subtitle: 'Layer 2 MAC switching vs Layer 3 IP routing' },
  { kind: 'internet', title: 'Internet Architecture', subtitle: 'Device → ISP → IXP BGP Backbone → Data Center' },
  { kind: 'dns', title: 'DNS Resolution', subtitle: 'Interactive 5-step lookup trace' },
  { kind: 'dhcp', title: 'DHCP Process (DORA)', subtitle: 'Interactive 4-step IP lease assignment' },
];
