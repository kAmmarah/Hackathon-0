import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Bot, MessageSquare, Database, UserCheck, Lightbulb } from 'lucide-react';

export default function ConceptPage() {
  return (
    <div>
      <PageHeader
        title="The Concept"
        description="Understanding the Personal AI Employee and how it differs from traditional chatbots."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Personal AI Employee</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
            A Personal AI Employee is an autonomous digital worker that operates like a smart consultant.
            It doesn&apos;t wait for you to ask questions—it proactively monitors your environment, identifies
            tasks, reasons through solutions, and proposes actions for your approval. Think of it as a
            capable assistant who learns your workflows and executes them with minimal oversight.
          </p>
          <Card>
            <div className="flex gap-4">
              <Lightbulb className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Smart Consultant Mental Model</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  Your Digital FTE doesn&apos;t just answer—it advises, proposes, and executes. You remain the
                  decision-maker; the agent handles research, drafting, and routine actions.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Chatbot vs Autonomous Agent</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <Card className="border-amber-200 dark:border-amber-900/50">
              <div className="flex gap-4">
                <MessageSquare className="h-8 w-8 shrink-0 text-amber-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Chatbot</h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <li>• Waits for your prompt</li>
                    <li>• Single-turn or limited context</li>
                    <li>• No persistent memory of environment</li>
                    <li>• No proactive action</li>
                  </ul>
                </div>
              </div>
            </Card>
            <Card className="border-teal-200 dark:border-teal-900/50">
              <div className="flex gap-4">
                <Bot className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Autonomous Agent</h3>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <li>• Monitors and acts on events</li>
                    <li>• Long-term memory and context</li>
                    <li>• Integrates with your tools</li>
                    <li>• Proposes and executes with approval</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Local-First & Privacy-First</h2>
          <Card>
            <div className="flex gap-4">
              <Database className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Your data stays on your machine. The Personal AI Employee runs locally where possible,
                  with sensitive operations—credentials, financial data, personal communications—handled
                  in your environment. We avoid unnecessary cloud dependencies and prioritize user control
                  over convenience.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Human-in-the-Loop Safety</h2>
          <Card>
            <div className="flex gap-4">
              <UserCheck className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Critical actions require your approval. The agent proposes; you decide. Whether it&apos;s
                  sending an email, updating a record, or triggering a workflow—the human remains
                  accountable. This isn&apos;t about limiting capability; it&apos;s about aligning autonomy
                  with responsibility.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
