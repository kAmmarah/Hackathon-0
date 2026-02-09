import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Award, Clock, CheckCircle, Target } from 'lucide-react';

const tiers = [
  {
    name: 'Bronze',
    color: 'border-amber-300 dark:border-amber-700',
    icon: Award,
    time: '1–2 weeks',
    features: [
      'Set up Claude Code + Obsidian',
      'Create one watcher (e.g., folder monitor)',
      'Basic MCP integration (e.g., filesystem)',
      'Single end-to-end flow documented',
    ],
    outcome: 'A working prototype that reacts to one event and performs one action.',
  },
  {
    name: 'Silver',
    color: 'border-zinc-300 dark:border-zinc-600',
    icon: Award,
    time: '2–4 weeks',
    features: [
      'Multiple watchers (file, API, or webhook)',
      'Orchestrator loop (Ralph Wiggum style)',
      'HITL approval for sensitive actions',
      'Obsidian knowledge base integration',
    ],
    outcome: 'An agent that proactively monitors, reasons, and executes with approval.',
  },
  {
    name: 'Gold',
    color: 'border-yellow-400 dark:border-yellow-600',
    icon: Award,
    time: '4–6 weeks',
    features: [
      'Full perception → reasoning → action pipeline',
      'Custom MCP servers (e.g., Odoo, Playwright)',
      'Audit logging and credential hygiene',
      'Real-world use case (e.g., support triage, invoicing)',
    ],
    outcome: 'A production-ready Digital FTE for a concrete workflow.',
  },
  {
    name: 'Platinum',
    color: 'border-teal-400 dark:border-teal-500',
    icon: Award,
    time: '6–8 weeks',
    features: [
      'Multi-agent or multi-workflow system',
      'Security review and ethics documentation',
      'Open-source release with docs',
      'Contribution to community tooling',
    ],
    outcome: 'A reference implementation others can learn from and extend.',
  },
];

export default function HackathonPage() {
  return (
    <div>
      <PageHeader
        title="Hackathon Tiers"
        description="Choose your level of commitment and capability. Each tier builds on the previous."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`${tier.color} border-2`}>
              <div className="flex items-center gap-3 mb-6">
                <tier.icon className="h-8 w-8 text-teal-500" />
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{tier.name}</h2>
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 mb-4">
                <Clock className="h-4 w-4" />
                <span>Time estimate: {tier.time}</span>
              </div>

              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Features</h3>
              <ul className="space-y-2 mb-6">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <CheckCircle className="h-4 w-4 shrink-0 text-teal-500 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2 flex items-center gap-2">
                  <Target className="h-4 w-4 text-teal-500" />
                  Expected Outcome
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{tier.outcome}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
