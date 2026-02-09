import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Calendar, Video, Users, BookOpen } from 'lucide-react';

export default function MeetingsPage() {
  return (
    <div>
      <PageHeader
        title="Research Meetings"
        description="Weekly community sessions for learning, sharing, and collaboration."
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
        <section>
          <Card>
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex gap-4 sm:flex-col sm:min-w-[180px]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-6 w-6 text-teal-500" />
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">When</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">Every Wednesday</p>
              </div>
              <div className="flex gap-4 sm:flex-col sm:min-w-[180px]">
                <div className="flex items-center gap-2">
                  <Video className="h-6 w-6 text-teal-500" />
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">Platform</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">Zoom + YouTube (recorded)</p>
              </div>
              <div className="flex gap-4 sm:flex-col sm:min-w-[180px]">
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-teal-500" />
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">Audience</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">Faculty, students, builders</p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Zoom & YouTube Details</h2>
          <Card>
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              Join live on Zoom for interactive discussions. Sessions are streamed and archived on YouTube
              for async learning. Links and calendar invites are shared in the community channels.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <span className="inline-flex items-center rounded-full bg-teal-100 dark:bg-teal-900/50 px-4 py-2 text-sm font-medium text-teal-800 dark:text-teal-200">
                Zoom link: (TBD in community)
              </span>
              <span className="inline-flex items-center rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                YouTube: (TBD in community)
              </span>
            </div>
          </Card>
        </section>

        <section>
          <Card>
            <div className="flex gap-4">
              <BookOpen className="h-8 w-8 shrink-0 text-teal-500" />
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Community Learning Emphasis</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  These meetings are designed for collective learning. Bring your progress, blockers, and ideas.
                  We demo architectures, debug watchers, review MCP implementations, and discuss security
                  and ethics. The goal is to build in public and learn together.
                </p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
