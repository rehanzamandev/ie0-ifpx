import { AlertTriangle, CheckCircle2, Lock, Scale, ShieldCheck, XCircle } from 'lucide-react';

const SHIELD_IMAGE = '/src/assets/images/ethical_hacking_shield_1798648902101.jpg';

export function EthicalHackingSection() {
  return (
    <section id="ethical-hacking" className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16 border-b border-slate-200 dark:border-slate-800/80">
      {/* Intro Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Section 01 · Foundations</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            What is Ethical Hacking?
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            <strong>Ethical Hacking</strong> is the authorized, legal, and structured practice of evaluating computers, networks, applications, and cloud infrastructure to discover security weaknesses before malicious actors can misuse them. An <strong>Ethical Hacker</strong> works strictly with written consent to help organizations strengthen defenses and protect user privacy.
          </p>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Unlike malicious hacking—which invades systems secretly to steal, disrupt, or extort—ethical hacking follows agreed Rules of Engagement, respects data privacy, avoids disrupting live operations, and concludes with actionable remediation guidance.
          </p>
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
              <strong>Strict Legal Boundary:</strong> Security testing must <em>only</em> be conducted on systems you own personally (such as isolated home lab VMs) or where explicit, documented written authorization has been granted by the system owner.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
            <img
              src={SHIELD_IMAGE}
              alt="Geometric crystalline security shield protecting dark layered server hardware"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* How it works + Why important */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">How Ethical Hacking Works</h3>
          <ol className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li><strong className="text-slate-900 dark:text-white">1. Authorization &amp; Scope:</strong> Obtain signed permission defining exact IP ranges, websites, schedules, and off-limits systems.</li>
            <li><strong className="text-slate-900 dark:text-white">2. Discovery &amp; Inventory:</strong> Map exposed assets, versions, and architecture defensively to see what exists.</li>
            <li><strong className="text-slate-900 dark:text-white">3. Controlled Assessment:</strong> Identify misconfigurations, missing patches, or weak authentication safely without damaging data.</li>
            <li><strong className="text-slate-900 dark:text-white">4. Documentation &amp; Disclosure:</strong> Write a clear report explaining risk impact, evidence, and step-by-step fixes.</li>
            <li><strong className="text-slate-900 dark:text-white">5. Remediation &amp; Retest:</strong> Verify that engineering teams patched every weakness cleanly before closing the engagement.</li>
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 space-y-4">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Why Ethical Hacking Matters</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <li>Protects personal privacy, healthcare records, financial savings, and school data from unauthorized exposure.</li>
            <li>Reveals configuration mistakes introduced during fast software releases before criminals find them.</li>
            <li>Validates whether firewalls, SIEM alerts, and incident response teams actually detect suspicious events.</li>
            <li>Builds public confidence in digital services and supports legal compliance standards like GDPR and NIST CSF.</li>
            <li>Trains the next generation of defensive engineers, SOC analysts, and secure software architects.</li>
          </ul>
        </div>
      </div>

      {/* Types of Hackers */}
      <div className="space-y-5">
        <div>
          <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Classification</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Types of Hackers</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'White Hat Hacker',
              intent: 'Authorized · Defensive',
              desc: 'Security professionals who test systems exclusively with written permission to identify weaknesses, report them transparently, and help fix them safely.',
              color: 'text-emerald-700 dark:text-emerald-400',
            },
            {
              title: 'Grey Hat Hacker',
              intent: 'Unlicensed · Legal Risk',
              desc: 'Individuals who sometimes probe systems without prior authorization before reporting discoveries. Even with good intentions, accessing systems without consent violates laws in many jurisdictions.',
              color: 'text-amber-700 dark:text-amber-400',
            },
            {
              title: 'Black Hat Hacker',
              intent: 'Unauthorized · Malicious',
              desc: 'Cybercriminals who unlawfully intrude into systems for theft, sabotage, ransomware, or fraud. Strictly illegal and harmful to individuals and society.',
              color: 'text-rose-700 dark:text-rose-400',
            },
          ].map((h) => (
            <div key={h.title} className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 space-y-2.5">
              <p className={`text-xs font-semibold ${h.color}`}>{h.intent}</p>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{h.title}</h4>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pen Testing vs Vulnerability Assessment + Responsible Disclosure */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 space-y-2">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Vulnerability Assessment</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A broad, systematic inventory check that identifies, classifies, and prioritizes known weaknesses (missing patches, weak headers, exposed ports) across many assets without attempting deep simulated exploitation.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 space-y-2">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Penetration Testing</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A focused, authorized simulation where specialists carefully evaluate whether discovered weaknesses can actually be combined to reach sensitive data—measuring real business impact and defender detection speed.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 glass-panel p-6 space-y-2">
          <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Responsible Disclosure</h4>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A cooperative process where a researcher privately reports a flaw to the affected vendor (via security.txt or bug bounty policy) and grants reasonable time to release a patch before publishing educational notes.
          </p>
        </div>
      </div>

      {/* Ethical vs Malicious Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-800">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Dimension</th>
              <th className="px-5 py-3.5 font-semibold text-emerald-700 dark:text-emerald-400">Ethical Hacking</th>
              <th className="px-5 py-3.5 font-semibold text-rose-700 dark:text-rose-400">Malicious Hacking</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#091124]">
            {[
              ['Permission', 'Explicit written authorization obtained first', 'Zero consent; illegal intrusion'],
              ['Primary Goal', 'Find and remediate weaknesses to protect users', 'Steal data, disrupt service, or extort money'],
              ['Transparency', 'Open scope, clear reports & remediation steps', 'Secretive, concealed, destructive'],
              ['Legal Standing', 'Legal career protected by formal agreements', 'Criminal offense carrying severe penalties'],
            ].map(([dim, eth, mal]) => (
              <tr key={dim}>
                <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white whitespace-nowrap">{dim}</td>
                <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{eth}</td>
                <td className="px-5 py-3.5 text-slate-600 dark:text-slate-300">{mal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Advantages & Disadvantages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Advantages &amp; Benefits</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>Protects digital information and user privacy proactively.</li>
            <li>Identifies security weaknesses before real attackers exploit them.</li>
            <li>Improves overall network security and segmentation hygiene.</li>
            <li>Helps organizations prevent costly outages and data breaches.</li>
            <li>Strengthens privacy guarantees across web, mobile, and cloud apps.</li>
            <li>Supports responsible, transparent security research.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 space-y-3">
          <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
            <XCircle className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Limitations &amp; Disadvantages</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>Requires strong technical knowledge and continuous study.</li>
            <li>Thorough assessments and remediation can be time-consuming.</li>
            <li>Dual-use security tools can be misused if handled irresponsibly.</li>
            <li>Incorrect or aggressive testing can disrupt fragile live systems.</li>
            <li>Security testing strictly requires prior legal permission.</li>
            <li>Tools, frameworks, and cloud technologies constantly change.</li>
          </ul>
        </div>
      </div>

      {/* Safety & Legal Education */}
      <div id="safety" className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 glass-panel p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-400">
            <Scale className="w-5 h-5" />
            <span className="text-xs font-medium">Cybersecurity Safety &amp; Legal Education</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            Ethics, Authorization &amp; Safe Lab Practice
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            CYBER NEXUS exists exclusively for educational and defensive learning. Every student must uphold digital ethics, respect user privacy, and obey applicable cybercrime laws worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
          {[
            { icon: ShieldCheck, title: 'Authorized Testing Only', text: 'Never scan, probe, or attempt logins against external networks or accounts without explicit written consent.' },
            { icon: Lock, title: 'Data Privacy & Ethics', text: 'Minimize personal data exposure, keep secrets encrypted, and stop immediately if unintended sensitive data appears.' },
            { icon: CheckCircle2, title: 'Safe Lab Environments', text: 'Build isolated virtual networks inside VirtualBox or VMware using snapshots and Host-Only adapters.' },
            { icon: Scale, title: 'Defensive Mindset', text: 'True expertise measures how well you protect systems, educate users, and respond calmly to incidents.' },
          ].map((item) => (
            <div key={item.title} className="space-y-2">
              <item.icon className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <h4 className="font-semibold text-slate-900 dark:text-white">{item.title}</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
