"use client";

import { BedDouble, CalendarCheck, DollarSign, ExternalLink, Map, Soup, CarFront } from "lucide-react";
import type { TripPlan } from "@/lib/types";

export default function ItineraryDisplay({ trip }: { trip: TripPlan }) {
  return (
    <section className="mt-8 space-y-6">
      <div className="rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6">
        <h2 className="mb-2 flex items-center gap-2 text-2xl font-bold"><Map className="h-6 w-6 text-emerald-400" />Trip Overview</h2>
        <p className="text-slate-200">{trip.tripOverview.summary}</p>
        <p className="mt-3 flex items-center gap-2 font-semibold text-emerald-300"><DollarSign className="h-5 w-5" />Estimated Total: {trip.tripOverview.estimatedTotalCost} {trip.tripOverview.currencyCode}</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
        <h3 className="mb-4 flex items-center gap-2 text-xl font-bold"><BedDouble className="h-5 w-5 text-emerald-400" />Hotel Recommendations</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {trip.hotelRecommendations.map((hotel) => (
            <article key={hotel.hotelName} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
              <h4 className="font-bold">{hotel.hotelName}</h4>
              <p className="mt-2 text-sm text-emerald-300">{hotel.estimatedPricePerNight}/night</p>
              <p className="mt-2 text-sm text-slate-300">{hotel.whyItFits}</p>
              <a href={hotel.bookingSearchLink} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">Search hotel <ExternalLink className="h-4 w-4" /></a>
            </article>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {trip.dailyItinerary.map((day) => (
          <article key={day.day} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold"><CalendarCheck className="h-5 w-5 text-emerald-400" />{day.day}</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <PlanBlock title="Morning" text={day.morning} />
              <PlanBlock title="Afternoon" text={day.afternoon} />
              <PlanBlock title="Evening" text={day.evening} />
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <h4 className="mb-2 flex items-center gap-2 font-semibold"><Soup className="h-4 w-4 text-emerald-400" />Meal Recommendations</h4>
                <ul className="list-inside list-disc text-sm text-slate-300">
                  {day.mealRecommendations.map((meal) => <li key={meal}>{meal}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-950/60 p-4">
                <h4 className="mb-2 flex items-center gap-2 font-semibold"><CarFront className="h-4 w-4 text-emerald-400" />Local Transit Cost</h4>
                <p className="text-sm text-slate-300">{day.estimatedLocalTransitCost}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-6">
        <h3 className="mb-4 text-xl font-bold">Booking Links</h3>
        <div className="flex flex-wrap gap-3">
          <BookingButton href={trip.bookingLinks.skyscanner} label="Skyscanner" />
          <BookingButton href={trip.bookingLinks.bookingCom} label="Booking.com" />
          <BookingButton href={trip.bookingLinks.viator} label="Viator" />
        </div>
      </div>
    </section>
  );
}

function PlanBlock({ title, text }: { title: string; text: string }) {
  return <div className="rounded-2xl bg-slate-950/60 p-4"><h4 className="mb-2 font-semibold text-emerald-300">{title}</h4><p className="text-sm leading-6 text-slate-300">{text}</p></div>;
}

function BookingButton({ href, label }: { href: string; label: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 hover:text-slate-950">{label}<ExternalLink className="h-4 w-4" /></a>;
}
