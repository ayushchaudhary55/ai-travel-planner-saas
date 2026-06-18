import { currentUser } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { Plane, Sparkles } from "lucide-react";
import TravelForm from "@/components/TravelForm";
import UpgradeCard from "@/components/UpgradeCard";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    redirect("/sign-in");
  }

  const dbUser = await prisma.user.upsert({
    where: { clerkId: clerkUser.id },
    update: {
      email: clerkUser.emailAddresses[0]?.emailAddress
    },
    create: {
      clerkId: clerkUser.id,
      email: clerkUser.emailAddresses[0]?.emailAddress,
      credits: 3
    }
  });

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-6 py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.25),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl">
          <header className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-500 p-3 text-slate-950">
                <Plane className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">NomadAI Planner</h1>
                <p className="text-sm text-slate-300">AI-powered custom travel itineraries</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm backdrop-blur md:block">
                Credits: <span className="font-bold text-emerald-400">{dbUser.credits}</span>
              </div>
              <UserButton />
            </div>
          </header>

          <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-5 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-400" />
                <h2 className="text-xl font-semibold">Create your dream itinerary</h2>
              </div>
              <TravelForm initialCredits={dbUser.credits} />
            </div>

            <UpgradeCard credits={dbUser.credits} />
          </div>
        </div>
      </section>
    </main>
  );
}
