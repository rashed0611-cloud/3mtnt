"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Baby, MessageCircle } from "lucide-react";
import { TourCard } from "@/components/public/tour-card";
import type { Tour } from "@/lib/types";
import { waLink } from "@/lib/site-facts";
import { cn } from "@/lib/utils";

const REGION_MATCHERS: { region: string; keywords: string[] }[] = [
  {
    region: "Middle East",
    keywords: ["dubai", "uae", "emirates", "abu dhabi", "sharjah", "saudi", "makkah", "madinah", "qatar", "doha", "oman", "bahrain", "kuwait"],
  },
  {
    region: "Bangladesh",
    keywords: ["cox", "bangladesh", "sylhet", "sajek", "saint martin", "bandarban", "kuakata", "chattogram", "khulna", "rangamati", "sundarban", "dhaka"],
  },
  {
    region: "Europe",
    keywords: ["switzerland", "france", "italy", "spain", "germany", "london", "paris", "europe", "netherlands", "greece", "turkey", "istanbul", "uk"],
  },
];

const REGION_ORDER = ["Asia", "Middle East", "Europe", "Bangladesh"];

function regionFor(destination: string): string {
  const value = destination.toLowerCase();
  for (const { region, keywords } of REGION_MATCHERS) {
    if (keywords.some((keyword) => value.includes(keyword))) return region;
  }
  return "Asia";
}

const BUDGETS = [
  { key: "any", label: "Any budget" },
  { key: "under", label: "Under ৳50,000" },
  { key: "over", label: "৳50,000+" },
] as const;

type BudgetKey = (typeof BUDGETS)[number]["key"];

export function HolidayShowcase({
  tours,
  total,
  covers,
}: {
  tours: Tour[];
  total: number;
  covers?: Record<string, string>;
}) {
  const [region, setRegion] = useState("all");
  const [budget, setBudget] = useState<BudgetKey>("any");

  const regions = useMemo(() => {
    const present = new Set(tours.map((tour) => regionFor(tour.destination)));
    return REGION_ORDER.filter((item) => present.has(item));
  }, [tours]);

  const filtered = useMemo(
    () =>
      tours.filter((tour) => {
        if (region !== "all" && regionFor(tour.destination) !== region) return false;
        if (budget === "under" && tour.adultPrice >= 50000) return false;
        if (budget === "over" && tour.adultPrice < 50000) return false;
        return true;
      }),
    [region, budget, tours],
  );

  const chipClass = (active: boolean) =>
    cn(
      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition",
      active
        ? "border-primary bg-primary text-white shadow-sm"
        : "border-slate-200 bg-white text-slate-600 hover:border-primary/30 hover:text-primary",
    );

  return (
    <div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Region</span>
          <button type="button" onClick={() => setRegion("all")} className={chipClass(region === "all")}>
            All regions
          </button>
          {regions.map((item) => (
            <button key={item} type="button" onClick={() => setRegion(item)} className={chipClass(region === item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Budget</span>
          {BUDGETS.map((item) => (
            <button key={item.key} type="button" onClick={() => setBudget(item.key)} className={chipClass(budget === item.key)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 6).map((tour) => (
            <TourCard key={tour.id} tour={tour} coverUrl={covers?.[tour.id]} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center">
          <p className="text-[13px] font-semibold text-ink">No priced package matches that combination yet</p>
          <p className="mx-auto mt-1 max-w-md text-[11.5px] leading-5 text-slate-500">
            Ask the desk on WhatsApp and we will quote from the full list of {total} published holidays.
          </p>
          <a
            href={waLink("Assalamu Alaikum! I am looking for a holiday package — please send me options.")}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Ask on WhatsApp
          </a>
        </div>
      )}

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-3.5">
        <Baby className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p className="text-[11.5px] leading-5 text-slate-600">
          Travelling with children? On every holiday package, the child rate is{" "}
          <strong className="font-semibold text-ink">65% of the adult price</strong> — no exceptions, no fine print. It is
          applied automatically in your written quote.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] text-slate-500">
          Showing {Math.min(filtered.length, 6)} of {total} published holidays · prices per adult in BDT
        </p>
        <Link
          href="/tours"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-[11.5px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
        >
          View all packages <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
