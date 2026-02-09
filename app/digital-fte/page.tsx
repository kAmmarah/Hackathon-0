import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Lightbulb } from 'lucide-react';

export default function DigitalFTEPage() {
  return (
    <div>
      <PageHeader
        title="Digital FTE vs Human"
        description="How autonomous digital workers compare to human FTEs—cost, capacity, and scaling."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-16">
        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Comparison Table</h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Factor</th>
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Human FTE</th>
                  <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">Digital FTE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Hours per year</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">~2,080</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">24/7 (8,760+)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Cost per task (routine)</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">$15–50+</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">$0.10–2</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Scaling</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Linear, slow</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Near-instant</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Flexibility</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">High (novel tasks)</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">High (defined workflows)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-zinc-700 dark:text-zinc-300">Consistency</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">Variable</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">High</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Cost per Task</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            For routine, well-defined tasks (data entry, triage, scheduling, simple approvals), a Digital FTE
            can complete work at a fraction of human cost. API and compute costs are predictable; labor costs
            scale with headcount.
          </p>
          <Card>
            <p className="text-zinc-600 dark:text-zinc-400">
              Example: Processing 100 invoices. Human: ~2 hours × $30/hr ≈ $60. Digital FTE: ~10 minutes
              compute + API ≈ $2–5.
            </p>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Annual Hours</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            A human FTE works ~2,080 hours/year (52 weeks × 40 hrs). A Digital FTE can operate continuously,
            handling overnight batch jobs, weekend monitoring, and cross-timezone coordination without
            overtime or burnout.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Scaling Differences</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6">
            Adding another human means hiring, onboarding, and management overhead. Adding another Digital FTE
            means spinning up another agent instance—minutes, not months.
          </p>
        </section>

        <section>
          <Card className="border-teal-200 dark:border-teal-900/50 bg-teal-50/50 dark:bg-teal-950/30">
            <div className="flex gap-4">
              <Lightbulb className="h-10 w-10 shrink-0 text-teal-600 dark:text-teal-400" />
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">The CEO Aha Moment</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  &quot;What if I could add 10 more FTEs overnight—without HR, benefits, or office space?
                  And they never sleep?&quot; That&apos;s the insight. Digital FTEs don&apos;t replace humans;
                  they handle the repetitive, scalable work so humans can focus on strategy, creativity,
                  and judgment.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
