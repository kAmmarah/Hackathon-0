import Link from 'next/link';
import { ArrowRight, Clock, Zap, Shield, BookOpen } from 'lucide-react';
import { Card } from '@/components/Card';

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-gradient-to-b from-teal-50/50 to-transparent dark:from-teal-950/20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl md:text-6xl">
            Personal AI Employee
            <span className="block text-teal-600 dark:text-teal-400">Hackathon 0</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-zinc-600 dark:text-zinc-400">
            Your life and business on autopilot. Local-first, agent-driven, human-in-the-loop.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/hackathon"
              className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-6 py-3 font-semibold text-white shadow-lg hover:bg-teal-700 transition-colors"
            >
              Join the Hackathon
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/architecture"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              View Architecture
            </Link>
            <Link
              href="/stack"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-6 py-3 font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Learn the Stack
            </Link>
          </div>
        </div>
      </section>

      {/* What is a Digital FTE */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">What is a Digital FTE?</h2>
        <p className="mt-4 max-w-3xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
          A Digital FTE (Full-Time Equivalent) is an autonomous AI agent that operates like a smart consultant:
          it observes your environment, reasons about tasks, proposes actions, and executes with your approval.
          Unlike chatbots that wait for prompts, a Digital FTE proactively monitors workflows and takes initiative—
          while keeping you in control via human-in-the-loop safeguards.
        </p>
      </section>

      {/* Why 2026 */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Why This Matters in 2026</h2>
        <p className="mt-4 max-w-3xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
          We're past the chatbot era. The next wave is autonomous digital workers that integrate into your
          systems, learn your workflows, and execute tasks 24/7. This hackathon bridges research and practice—
          giving university faculty, students, and builders the tools to design, deploy, and evaluate these
          next-gen agents.
        </p>
      </section>

      {/* Key Benefits */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-10">Key Benefits</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/50">
                <Clock className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">24/7 Operation</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Your Digital FTE works around the clock, handling routine tasks while you sleep.
                </p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/50">
                <Zap className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Cost Reduction</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Dramatically lower cost per task compared to human FTEs for repetitive workflows.
                </p>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-100 dark:bg-teal-900/50">
                <Shield className="h-6 w-6 text-teal-600 dark:text-teal-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Autonomy with Safety</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Human-in-the-loop approvals ensure you stay in control of critical decisions.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Ready to build?</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Explore the tiers and join the community.</p>
            </div>
            <div className="flex gap-4">
              <Link
                href="/hackathon"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                Join Hackathon
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
