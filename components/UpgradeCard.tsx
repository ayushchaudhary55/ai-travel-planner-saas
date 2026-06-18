import { CreditCard, Crown, Zap } from "lucide-react";

export default function UpgradeCard({ credits }: { credits: number }) {
  return (
    <aside className="rounded-3xl border border-emerald-400/20 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
      <div className="mb-4 inline-flex rounded-2xl bg-emerald-500/10 p-3 text-emerald-400">
        <Crown className="h-6 w-6" />
      </div>

      <h3 className="text-2xl font-bold">Go Pro</h3>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        You currently have <span className="font-bold text-emerald-400">{credits}</span> free generations.
        Upgrade when credits finish and unlock unlimited premium itineraries.
      </p>

      <div className="mt-6 space-y-3 text-sm text-slate-300">
        <p className="flex items-center gap-2"><Zap className="h-4 w-4 text-emerald-400" />Unlimited AI trip generations</p>
        <p className="flex items-center gap-2"><Zap className="h-4 w-4 text-emerald-400" />Affiliate-ready booking links</p>
        <p className="flex items-center gap-2"><Zap className="h-4 w-4 text-emerald-400" />Premium travel templates</p>
      </div>

      <button type="button" className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">
        <CreditCard className="h-5 w-5" />Upgrade with Stripe
      </button>

      <p className="mt-3 text-xs text-slate-500">Stripe checkout placeholder. Connect this button to `/api/stripe/checkout` later.</p>
    </aside>
  );
}
