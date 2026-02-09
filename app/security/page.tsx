import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Key, Shield, UserCheck, FileText, AlertTriangle } from 'lucide-react';

export default function SecurityPage() {
  return (
    <div>
      <PageHeader
        title="Security & Ethics"
        description="How we handle credentials, privacy, and human accountability."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Credential Handling</h2>
          <Card>
            <div className="flex gap-4">
              <Key className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Credentials (API keys, passwords, OAuth tokens) should never be hardcoded. Use environment
                  variables, secret managers, or system keychains. The agent receives credentials at runtime
                  through secure channels—never stores them in Obsidian or logs.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Local-First Privacy</h2>
          <Card>
            <div className="flex gap-4">
              <Shield className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Sensitive data stays on your machine. Prefer local LLMs where feasible; when using cloud
                  APIs, avoid sending PII unless necessary. Obsidian vaults, watcher logs, and MCP state
                  should reside in your controlled environment.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Human-in-the-Loop (HITL) Approvals</h2>
          <Card>
            <div className="flex gap-4">
              <UserCheck className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Actions that commit money, send communications, or modify production data require explicit
                  human approval. The agent proposes; the human approves or rejects. No silent autonomy for
                  high-stakes operations.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Audit Logs</h2>
          <Card>
            <div className="flex gap-4">
              <FileText className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Every action the agent takes should be logged: what was proposed, what was approved,
                  what was executed, and by whom. Audit trails enable debugging and accountability.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">When AI Must NOT Act Autonomously</h2>
          <Card className="border-amber-200 dark:border-amber-900/50">
            <div className="flex gap-4">
              <AlertTriangle className="h-8 w-8 shrink-0 text-amber-500" />
              <div>
                <ul className="space-y-2 text-zinc-600 dark:text-zinc-400">
                  <li>• Financial transactions above a threshold</li>
                  <li>• Sending messages on behalf of humans (without approval)</li>
                  <li>• Deleting or modifying critical data</li>
                  <li>• Making legal or contractual commitments</li>
                  <li>• Accessing or sharing personal health/financial information</li>
                </ul>
                <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                  When in doubt, require approval. Autonomy is for scale; accountability is non-negotiable.
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Human Accountability</h2>
          <Card>
            <p className="text-zinc-600 dark:text-zinc-400">
              The human operator is ultimately responsible. If the agent makes a mistake, the human who
              approved or deployed it is accountable. Design systems with clear ownership and escalation
              paths. Document decisions and tradeoffs.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
}
