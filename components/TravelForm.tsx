"use client";

import { useState } from "react";
import { Accessibility, CalendarDays, Compass, Loader2, MapPin, Sparkles, Users, WalletCards } from "lucide-react";
import ItineraryDisplay from "@/components/ItineraryDisplay";
import type { TravelFormInput, TripPlan } from "@/lib/types";

const today = new Date().toISOString().split("T")[0];

export default function TravelForm({ initialCredits }: { initialCredits: number }) {
  const [credits, setCredits] = useState(initialCredits);
  const [loading, setLoading] = useState(false);
  const [trip, setTrip] = useState<TripPlan | null>(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState<TravelFormInput>({
    destination: "",
    startDate: today,
    endDate: today,
    duration: 1,
    budgetType: "Moderate",
    customBudget: undefined,
    groupType: "Couple",
    vibe: "Culture/History",
    specialRequirements: ""
  });

  function update<K extends keyof TravelFormInput>(key: K, value: TravelFormInput[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "startDate" || key === "endDate") {
        const start = new Date(next.startDate);
        const end = new Date(next.endDate);
        const diff = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000) + 1);
        next.duration = diff;
      }
      return next;
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setTrip(null);
    setLoading(true);

    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setTrip(data.trip);
      setCredits(data.remainingCredits);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate trip.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 md:col-span-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><MapPin className="h-4 w-4 text-emerald-400" />Destination</span>
          <input required value={form.destination} onChange={(e) => update("destination", e.target.value)} placeholder="Example: Bali, Paris, Dubai, Manali" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 transition placeholder:text-slate-500 focus:ring-2" />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><CalendarDays className="h-4 w-4 text-emerald-400" />Start date</span>
          <input type="date" required value={form.startDate} onChange={(e) => update("startDate", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 focus:ring-2" />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><CalendarDays className="h-4 w-4 text-emerald-400" />End date</span>
          <input type="date" required min={form.startDate} value={form.endDate} onChange={(e) => update("endDate", e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 focus:ring-2" />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><WalletCards className="h-4 w-4 text-emerald-400" />Budget</span>
          <select value={form.budgetType} onChange={(e) => update("budgetType", e.target.value as TravelFormInput["budgetType"])} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 focus:ring-2">
            <option>Budget</option><option>Moderate</option><option>Luxury</option><option>Custom</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-200">Custom budget number</span>
          <input type="number" min={0} disabled={form.budgetType !== "Custom"} value={form.customBudget ?? ""} onChange={(e) => update("customBudget", Number(e.target.value))} placeholder="Example: 75000" className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 disabled:opacity-40 focus:ring-2" />
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><Users className="h-4 w-4 text-emerald-400" />Group type</span>
          <select value={form.groupType} onChange={(e) => update("groupType", e.target.value as TravelFormInput["groupType"])} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 focus:ring-2">
            <option>Solo</option><option>Couple</option><option>Family</option><option>Friends</option>
          </select>
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><Compass className="h-4 w-4 text-emerald-400" />Travel vibe</span>
          <select value={form.vibe} onChange={(e) => update("vibe", e.target.value as TravelFormInput["vibe"])} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 focus:ring-2">
            <option>Adventure</option><option>Relaxation</option><option>Culture/History</option><option>Foodie</option><option>Shopping</option>
          </select>
        </label>

        <label className="space-y-2 md:col-span-2">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-200"><Accessibility className="h-4 w-4 text-emerald-400" />Special requirements</span>
          <textarea value={form.specialRequirements} onChange={(e) => update("specialRequirements", e.target.value)} placeholder="Example: vegan food, halal meals, wheelchair access, kids, pets, elderly parents" rows={4} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none ring-emerald-500 transition placeholder:text-slate-500 focus:ring-2" />
        </label>

        <button disabled={loading || credits <= 0} className="md:col-span-2 flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-5 py-4 font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
          {credits <= 0 ? "No credits left — upgrade required" : "Generate AI Travel Plan"}
        </button>
      </form>

      {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</div>}
      {trip && <ItineraryDisplay trip={trip} />}
    </div>
  );
}
