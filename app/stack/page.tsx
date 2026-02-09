import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Cpu, BookOpen, FileCode, Globe, Plug, Monitor, Building2 } from 'lucide-react';

const stackItems = [
  {
    name: 'Claude Code',
    icon: Cpu,
    why: 'The reasoning engine. Claude Code handles planning, tool use, and execution. Its long context and strong instruction-following make it ideal for autonomous agent workflows.',
  },
  {
    name: 'Obsidian',
    icon: BookOpen,
    why: 'Memory and GUI. Obsidian stores the agent\'s knowledge base, notes, and context. Markdown-based, local-first, and plugin-friendly—perfect for an agent that reads and writes structured knowledge.',
  },
  {
    name: 'Python',
    icon: FileCode,
    why: 'Watchers and glue. Python excels at file watching, API polling, and system integration. Watchers are typically Python scripts that emit events into the orchestrator.',
  },
  {
    name: 'Node.js',
    icon: Globe,
    why: 'Servers and tooling. Node.js powers MCP servers, webhooks, and integration layers. Fast, async, and a huge ecosystem for APIs and automation.',
  },
  {
    name: 'MCP (Model Context Protocol)',
    icon: Plug,
    why: 'The agent\'s hands. MCP standardizes how AI models invoke tools—browser automation, databases, email, etc. One protocol, many capabilities.',
  },
  {
    name: 'Playwright',
    icon: Monitor,
    why: 'Browser automation. When the agent needs to interact with web apps, Playwright provides reliable, cross-browser automation. Essential for workflows that involve legacy or custom UIs.',
  },
  {
    name: 'Odoo Community',
    icon: Building2,
    why: 'ERP and business workflows. Odoo is open-source ERP—invoicing, CRM, inventory. Many real-world Digital FTEs will integrate with Odoo for operational tasks.',
  },
];

export default function StackPage() {
  return (
    <div>
      <PageHeader
        title="Tech Stack"
        description="Why each tool is chosen for the Personal AI Employee architecture."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="space-y-6">
          {stackItems.map((item) => (
            <Card key={item.name}>
              <div className="flex gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/50">
                  <item.icon className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">{item.why}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
