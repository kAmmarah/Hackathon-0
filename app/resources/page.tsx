import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { BookOpen, GraduationCap, BookMarked } from 'lucide-react';

const resources = [
  {
    title: 'Prerequisites',
    icon: BookOpen,
    items: [
      { name: 'Claude Code basics', desc: 'Getting started with Claude Code and the IDE.' },
      { name: 'Obsidian fundamentals', desc: 'Markdown, vaults, and plugins.' },
      { name: 'Python scripting', desc: 'File I/O, APIs, and simple daemons.' },
      { name: 'Node.js & npm', desc: 'Packages, async/await, and REST.' },
    ],
  },
  {
    title: 'Core Learning',
    icon: GraduationCap,
    items: [
      { name: 'Model Context Protocol (MCP)', desc: 'Spec, tool definition, and server implementation.' },
      { name: 'Watcher patterns', desc: 'File watchers, webhooks, and event-driven design.' },
      { name: 'Orchestrator loops', desc: 'Perceive → reason → act; Ralph Wiggum pattern.' },
      { name: 'Human-in-the-loop design', desc: 'Approval flows, escalation, and audit.' },
    ],
  },
  {
    title: 'Deep Dives',
    icon: BookMarked,
    items: [
      { name: 'MCP server development', desc: 'Building custom tools for Claude.' },
      { name: 'Playwright automation', desc: 'Browser automation for web workflows.' },
      { name: 'Odoo API integration', desc: 'ERP automation and business logic.' },
      { name: 'Security & credential management', desc: 'Best practices for production agents.' },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        title="Learning Resources"
        description="Prerequisites, core concepts, and deep dives for building Personal AI Employees."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="space-y-12">
          {resources.map((group) => (
            <section key={group.title}>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
                <group.icon className="h-6 w-6 text-teal-500" />
                {group.title}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {group.items.map((item) => (
                  <Card key={item.name}>
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
