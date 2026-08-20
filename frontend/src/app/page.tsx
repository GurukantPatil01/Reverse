import HealthMonitor from '@/components/HealthMonitor';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 md:p-12 flex flex-col justify-between">
      <div className="max-w-5xl mx-auto w-full space-y-10">
        {/* Header */}
        <header className="space-y-3 text-center sm:text-left border-b border-slate-800/80 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            Phase 0 — Foundation Complete
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            REVERSE <span className="text-indigo-400 font-light">Engine</span>
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl">
            Autonomous Collaborative AI System Foundation. Next.js App Router communicating with FastAPI backend, PostgreSQL, and Redis.
          </p>
        </header>

        {/* Dashboard Component */}
        <HealthMonitor />
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-xs text-slate-500 border-t border-slate-800/40 pt-6">
        REVERSE System Architecture — Solo Developer V1 Foundation
      </footer>
    </main>
  );
}
