import Link from 'next/link';
import { Cpu, Github, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              Personal AI Employee Hackathon
            </span>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm">
            <Link
              href="/concept"
              className="text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Concept
            </Link>
            <Link
              href="/architecture"
              className="text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Architecture
            </Link>
            <Link
              href="/hackathon"
              className="text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Hackathon
            </Link>
            <Link
              href="/resources"
              className="text-zinc-600 dark:text-zinc-400 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Resources
            </Link>
          </nav>
        </div>

        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl">
          Building Autonomous Digital FTEs (2026). Local-first, agent-driven, human-in-the-loop.
        </p>

        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Created by{' '}
          <a
            href="https://github.com/kAmmarah"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-teal-600 dark:text-teal-400 hover:underline"
          >
            Ammara Dawood
          </a>
        </p>

        <div className="mt-6 flex gap-4">
          <a
            href="https://github.com/kAmmarah/Hackathon-0"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
            aria-label="YouTube"
          >
            <Youtube className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
