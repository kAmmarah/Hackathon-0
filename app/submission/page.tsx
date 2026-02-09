import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { FileVideo, Github, ClipboardList, Percent } from 'lucide-react';

export default function SubmissionPage() {
  return (
    <div>
      <PageHeader
        title="Submission & Judging"
        description="Requirements, deliverables, and how entries are evaluated."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Submission Requirements</h2>
          <div className="space-y-4">
            <Card>
              <div className="flex gap-4">
                <FileVideo className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Demo Video</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    A 5–10 minute walkthrough showing your Digital FTE in action: the watcher triggering,
                    Claude reasoning, approval flow, and MCP execution. Explain the use case and architecture.
                  </p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex gap-4">
                <Github className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">GitHub Repo</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    Public repository with README, setup instructions, and (where possible) runnable code.
                    Include watcher scripts, MCP configs, and Obsidian templates.
                  </p>
                </div>
              </div>
            </Card>
            <Card>
              <div className="flex gap-4">
                <ClipboardList className="h-8 w-8 shrink-0 text-teal-500" />
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Documentation</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    Architecture diagram, security considerations, and a brief reflection on what you learned
                    and what you&apos;d improve.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Judging Criteria (Weights)</h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Criterion</th>
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Weight</th>
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Technical implementation</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">30%</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Quality of watchers, MCP integration, orchestrator design</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Use case & impact</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">25%</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Clarity of problem, real-world applicability</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Security & ethics</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">20%</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">HITL design, credential handling, auditability</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Documentation & reproducibility</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">15%</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">README, setup, architecture docs</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Creativity & innovation</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">10%</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Novel approaches, community contribution</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
