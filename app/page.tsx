import Link from "next/link";
import { Plane, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.28),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_35%)]" />
        <div className="relative max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-500 text-slate-950">
            <Plane className="h-8 w-8" />
          </div>
          <h1 className="text-5xl font-black tracking-tight md:text-7xl">AI Travel Plans That Feel Personal</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Generate multi-day itineraries with hotels, meals, transit estimates, budget logic, and booking links.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-4 font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            <Sparkles className="h-5 w-5" />
            Start Planning
          </Link>
        </div>
      </section>
    </main>
  );
}
