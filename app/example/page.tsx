import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { MessageSquare, Eye, Cpu, UserCheck, Plug, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    desc: 'User receives a message or business inquiry.',
  },
  {
    icon: Eye,
    title: 'Watcher',
    desc: 'Watcher detects new WhatsApp message (via API or integration) and emits event.',
  },
  {
    icon: Cpu,
    title: 'Claude',
    desc: 'Orchestrator wakes Claude with context. Claude reasons: summarize, draft reply, or escalate?',
  },
  {
    icon: UserCheck,
    title: 'Approval',
    desc: 'Claude proposes action. Human approves or edits the proposed reply.',
  },
  {
    icon: Plug,
    title: 'MCP',
    desc: 'MCP server (e.g., WhatsApp API) sends the approved message.',
  },
  {
    icon: CheckCircle,
    title: 'Done',
    desc: 'Reply sent. Audit log updated. Agent ready for next event.',
  },
];

export default function ExamplePage() {
  return (
    <div>
      <PageHeader
        title="Example Flow"
        description="End-to-end: WhatsApp → Watcher → Claude → Approval → MCP → Done."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <section>
          <p className="text-zinc-600 dark:text-zinc-400 mb-12">
            This example walks through a complete flow: a business receives a WhatsApp message, the
            agent processes it, proposes a reply, the human approves, and the agent sends it.
          </p>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-400 font-bold">
                  {i + 1}
                </div>
                <Card className="flex-1">
                  <div className="flex gap-4">
                    <step.icon className="h-6 w-6 shrink-0 text-teal-500 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{step.title}</h3>
                      <p className="mt-1 text-zinc-600 dark:text-zinc-400">{step.desc}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Card className="bg-teal-50/50 dark:bg-teal-950/30 border-teal-200 dark:border-teal-900/50">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Key Takeaways</h3>
            <ul className="mt-4 space-y-2 text-zinc-600 dark:text-zinc-400">
              <li>• The watcher pushes events—no user prompt needed.</li>
              <li>• Claude reasons over context and proposes, never executes blindly.</li>
              <li>• Human approval gates the send—HITL in action.</li>
              <li>• MCP provides the &quot;hands&quot; to interact with external systems.</li>
            </ul>
          </Card>
        </section>
      </div>
    </div>
  );
}
