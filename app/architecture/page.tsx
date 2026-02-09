import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Brain, BookOpen, Eye, Hand, Repeat, ArrowRight } from 'lucide-react';

export default function ArchitecturePage() {
  return (
    <div>
      <PageHeader
        title="Architecture"
        description="How the Personal AI Employee is built: brain, memory, senses, hands, and the orchestrator loop."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">System Overview</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <div className="flex gap-4">
                <Brain className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Brain</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Claude Code</p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">Reasoning, planning, and code execution.</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex gap-4">
                <BookOpen className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Memory & GUI</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Obsidian</p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">Knowledge base, notes, and context.</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex gap-4">
                <Eye className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Senses</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Watchers (Python)</p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">Monitor files, APIs, and events.</p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex gap-4">
                <Hand className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Hands</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">MCP Servers</p>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-500">Execute actions (browser, email, DB).</p>
                </div>
              </div>
            </Card>
            <Card className="sm:col-span-2">
              <div className="flex gap-4">
                <Repeat className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Orchestrator & Ralph Wiggum Loop</h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Continuous perceive → reason → act cycle. Named after the &quot;I&apos;m helping!&quot; loop:
                    the agent keeps checking for new work and taking initiative.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Flow: Perception → Reasoning → Action</h2>
          <Card>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
              <div className="flex-1">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50">
                  <Eye className="h-6 w-6 text-teal-600" />
                </div>
                <h4 className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">Perception</h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Watchers detect changes; agent receives context.</p>
              </div>
              <ArrowRight className="h-6 w-6 text-zinc-400 shrink-0 hidden sm:block" />
              <div className="flex-1">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50">
                  <Brain className="h-6 w-6 text-teal-600" />
                </div>
                <h4 className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">Reasoning</h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Claude plans and proposes actions.</p>
              </div>
              <ArrowRight className="h-6 w-6 text-zinc-400 shrink-0 hidden sm:block" />
              <div className="flex-1">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 dark:bg-teal-900/50">
                  <Hand className="h-6 w-6 text-teal-600" />
                </div>
                <h4 className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">Action</h4>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">MCP tools execute; HITL approves when needed.</p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Why Watchers Solve Lazy Agents</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            Agents that rely on user prompts are &quot;lazy&quot;—they don&apos;t act until asked. Watchers solve this by
            pushing events into the agent&apos;s context. When a file changes, a message arrives, or a webhook fires,
            the watcher triggers the orchestrator. The agent doesn&apos;t need to poll; it reacts.
          </p>
          <Card>
            <p className="text-zinc-600 dark:text-zinc-400">
              Example: A watcher monitors your inbox. New email → event → orchestrator wakes Claude →
              Claude summarizes and proposes a reply → you approve → MCP sends the email. No prompt required.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
}
