import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  CalendarX2,
  Coins,
  CreditCard,
  FileCheck2,
  FileText,
  Hotel,
  Landmark,
  MessageCircle,
  Moon,
  Phone,
  Plane,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { HolidayShowcase } from "@/components/public/holiday-showcase";
import { TravelSearch, type HajjOption } from "@/components/public/travel-search";
import { TrustStrip } from "@/components/public/trust-strip";
import { getPublicDatabase } from "@/lib/db/public";
import { listCatalogCovers, listProductImages } from "@/lib/media";
import { toMediaDisplayUrl } from "@/lib/media-url";
import { SITE_HOURS, VISA_COUNTRIES, packageDays, waLink } from "@/lib/site-facts";
import type { HajjPackage } from "@/lib/types";
import { cn, formatMoney, titleCase } from "@/lib/utils";

const HERO_POINTS = [
  { icon: ShieldCheck, text: "No online payment — enquiry only" },
  { icon: Coins, text: "All prices in BDT (৳)" },
  { icon: BadgePercent, text: "Book with a 30% deposit" },
];

const SERVICES = [
  {
    title: "Flights",
    text: "Domestic and international fares checked by a person, not just a search engine — with baggage, change and refund rules explained before you pay.",
    href: "/flights",
    cta: "Check a fare",
    icon: Plane,
  },
  {
    title: "Hotels",
    text: "Checked hotel partners across our destinations, from Cox's Bazar beachfront stays to city hotels in Bangkok and Dubai — booked alongside your flights.",
    href: "/hotels",
    cta: "Find a hotel",
    icon: Hotel,
  },
  {
    title: "Visa processing",
    text: "Files prepared and tracked for 24 countries, with a clear document checklist and realistic processing windows for every application.",
    href: "/visas",
    cta: "See the 24 countries",
    icon: FileCheck2,
  },
];

const HAJJ_GROUPS: { kind: HajjPackage["kind"]; label: string }[] = [
  { kind: "ramadan_umrah", label: "Ramadan Umrah" },
  { kind: "umrah", label: "Umrah" },
  { kind: "hajj", label: "Hajj" },
];

const MILESTONES = [
  { percent: "30%", text: "Deposit to confirm your seat once availability is verified and quoted in writing." },
  { percent: "40%", text: "Second milestone while your documents, visa and group file are processed." },
  { percent: "30%", text: "Final balance before departure — every payment receipted in writing." },
];

const STEPS = [
  {
    title: "Enquire",
    text: "Message us on WhatsApp, call, or visit the Feni office with the trip you have in mind — destination, rough dates, who's travelling.",
  },
  {
    title: "Get a written quote",
    text: "A named specialist confirms live availability and fare rules, then sends an itemised quote in BDT — adult, child and add-on costs shown separately.",
  },
  {
    title: "Book with 30%",
    text: "Confirm with a 30% deposit by bKash, Nagad or bank transfer. You receive a written receipt for this and every payment after it.",
  },
  {
    title: "Balance in milestones",
    text: "The rest is paid in agreed milestones before departure (Hajj & Umrah run 30% / 40% / 30%). Documents and tickets are handed over as each stage completes.",
  },
];

const POLICY_CARDS = [
  {
    title: "Booking policy",
    href: "/policies#booking",
    icon: FileText,
    points: [
      "All bookings are enquiry-based — nothing is sold or paid for online.",
      "A booking is confirmed when the 30% deposit is received.",
      "On holiday packages, the child rate is 65% of the adult price.",
    ],
  },
  {
    title: "Payment options",
    href: "/policies#payment",
    icon: Wallet,
    points: [
      "bKash, Nagad or bank transfer — to the company account.",
      "Every payment gets a written receipt; it is your proof of payment.",
      "All amounts are in Bangladeshi taka (BDT / ৳).",
    ],
  },
  {
    title: "Cancellation & refunds",
    href: "/policies#cancellation",
    icon: CalendarX2,
    points: [
      "Holiday packages: free cancellation up to 7 days before departure.",
      "Visas: refunds follow the embassy policy for that country.",
      "Hajj & Umrah: milestone payments as set out in your written quote.",
    ],
  },
];

export default async function HomePage() {
  const db = await getPublicDatabase();
  const settings = db.settings;
  const appearance = settings.appearance;
  const banner = appearance.banner;
  const bannerImage = toMediaDisplayUrl(banner.imageUrl);
  const hasBanner = Boolean(bannerImage);
  const whatsapp = appearance.brand.whatsapp || settings.phone;

  const tours = db.tours.filter((tour) => tour.status === "active");
  const tourCovers = Object.fromEntries(await listCatalogCovers("tour"));
  for (const image of await listProductImages("tour")) {
    if (!tourCovers[image.entityId]) tourCovers[image.entityId] = image.url;
  }
  const visas = db.visas.filter((visa) => visa.status === "active");
  const hotels = db.hotels.filter((hotel) => hotel.status === "publish");
  const hajjPackages = db.hajjPackages.filter((pkg) => pkg.status === "active");

  const visaCountries = Array.from(new Set(visas.map((visa) => visa.country))).sort();
  const hotelLocations = Array.from(new Set(hotels.map((hotel) => hotel.location))).sort();
  const holidayDestinations = Array.from(new Set(tours.map((tour) => tour.destination))).sort();

  const hajjOptions: HajjOption[] = hajjPackages.map((pkg) => ({
    id: pkg.id,
    title: pkg.title,
    days: packageDays(pkg.departureDate, pkg.returnDate),
    price: pkg.price,
  }));

  const hajjGroups = HAJJ_GROUPS.map((group) => ({
    ...group,
    packages: hajjPackages
      .filter((pkg) => pkg.kind === group.kind)
      .sort((a, b) => a.price - b.price),
  })).filter((group) => group.packages.length);

  return (
    <>
      {/* Hero + tabbed WhatsApp enquiry widget */}
      <section
        className={cn(
          "relative overflow-hidden border-b border-slate-200",
          hasBanner ? "text-white" : "bg-gradient-to-b from-primary/12 via-page to-white",
        )}
      >
        {hasBanner ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bannerImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0" style={{ background: `rgba(15, 23, 42, ${Math.max(banner.overlay, 62) / 100})` }} />
          </>
        ) : (
          <>
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-24 top-32 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          </>
        )}

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1
              className={cn(
                "text-[32px] font-bold leading-[1.08] tracking-tight sm:text-[46px]",
                hasBanner ? "text-white" : "text-ink",
              )}
            >
              Holidays, flights and pilgrimages — planned properly, priced in taka.
            </h1>
            <p
              className={cn(
                "mx-auto mt-4 max-w-2xl text-[13.5px] leading-7 sm:text-[14.5px]",
                hasBanner ? "text-white/85" : "text-slate-600",
              )}
            >
              One travel desk in Feni for holiday packages, flight fares, hotel stays, visa files and Hajj &amp; Umrah.
              Tell us the trip — a specialist confirms availability and sends a written quote before you pay anything.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {HERO_POINTS.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold",
                    hasBanner
                      ? "border-white/25 bg-white/10 text-white backdrop-blur"
                      : "border-primary/15 bg-white text-slate-600 shadow-sm",
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", hasBanner ? "text-emerald-300" : "text-emerald-500")} /> {text}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-7 max-w-5xl text-left">
            <TravelSearch
              hotelLocations={hotelLocations}
              holidayDestinations={holidayDestinations}
              visaCountries={visaCountries}
              hajjPackages={hajjOptions}
              whatsapp={whatsapp}
            />
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Holidays */}
      <section className="border-b border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">Holiday packages</p>
              <h2 className="mt-1.5 text-[26px] font-bold tracking-tight text-ink">
                {tours.length} published holidays, one honest starting price
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
                Fixed departures, private itineraries and family trips. These are the packages travellers ask us for
                most — tap Enquire and the desk confirms live availability and the full itemised price on WhatsApp.
              </p>
            </div>
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              View all packages <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <HolidayShowcase tours={tours} total={tours.length} covers={tourCovers} />
        </div>
      </section>

      {/* One travel desk */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">One travel desk</p>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">Flights, stays and visas — joined up</h2>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
              Everything sits with the same Feni team, so nothing falls between suppliers between your first enquiry
              and your return home.
            </p>
          </div>
          <div className="flex gap-6">
            {[
              { value: tours.length, label: "Holiday packages" },
              { value: hotels.length, label: "Hotel partners" },
              { value: VISA_COUNTRIES.length, label: "Visa countries" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-[24px] font-bold leading-none text-ink">{stat.value}</p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ title, text, href, cta, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink group-hover:text-primary">{title}</h3>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{text}</p>
              <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-primary">
                {cta} <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hajj & Umrah */}
      {hajjGroups.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#07332a] via-[#0a4a3b] to-[#0b6b4f] px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-emerald-300/20" />
            <div className="absolute -bottom-24 right-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-100">
                <Landmark className="h-3 w-3" /> Hajj &amp; Umrah
              </span>
              <h2 className="mt-3 max-w-xl text-[26px] font-bold leading-tight sm:text-[30px]">
                A pilgrimage planned with care, from paperwork to return
              </h2>
              <p className="mt-2 max-w-xl text-[12.5px] leading-6 text-emerald-100/80">
                Group leaders, document readiness and clear payment milestones. Prices below are per pilgrim; 2027
                groups — dates confirmed on enquiry.
              </p>
              <p className="mt-2 max-w-xl text-[12px] leading-6 text-emerald-100/70">
                The pilgrimage desk stays with your family for the whole journey — documents, payments and group travel
                handled in one file.
              </p>

              <div className="mt-7 grid gap-6 lg:grid-cols-2">
                {hajjGroups.map((group) => (
                  <div key={group.kind}>
                    <h3 className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide text-emerald-100">
                      {group.kind === "hajj" ? <Landmark className="h-4 w-4" /> : <Moon className="h-4 w-4" />} {group.label}
                    </h3>
                    <div className="mt-3 space-y-2">
                      {group.packages.map((pkg) => {
                        const days = packageDays(pkg.departureDate, pkg.returnDate);
                        const tierLabel =
                          pkg.tier && !pkg.title.toLowerCase().includes(pkg.tier.toLowerCase()) ? ` · ${titleCase(pkg.tier)}` : "";
                        return (
                          <div
                            key={pkg.id}
                            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-semibold">{pkg.title}</p>
                              <p className="text-[10.5px] text-emerald-100/70">
                                {days ? `${days} days` : "Duration on enquiry"}{tierLabel}
                              </p>
                            </div>
                            <p className="text-[13px] font-bold">
                              <span className="mr-1 text-[9.5px] font-medium uppercase tracking-wide text-emerald-100/70">Per pilgrim</span>
                              {formatMoney(pkg.price, "BDT", 0)}
                            </p>
                            <a
                              href={waLink(
                                `Assalamu Alaikum! I want to enquire about the package "${pkg.title}" (${days} days, ${formatMoney(pkg.price, "BDT", 0)} per pilgrim).`,
                                whatsapp,
                              )}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-emerald-900 transition hover:bg-emerald-50"
                            >
                              <MessageCircle className="h-3 w-3" /> Enquire
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-5">
                <h3 className="text-[14px] font-bold">How pilgrimage payments work — 30 / 40 / 30</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {MILESTONES.map((milestone) => (
                    <div key={milestone.percent + milestone.text} className="rounded-xl bg-white/10 px-4 py-3.5">
                      <p className="text-[20px] font-bold leading-none">{milestone.percent}</p>
                      <p className="mt-1.5 text-[11px] leading-5 text-emerald-100/80">{milestone.text}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11.5px] leading-5 text-emerald-100/75">
                  Pay by bKash, Nagad or bank transfer. Group departure dates for the 2027 season are confirmed on
                  enquiry — we never print a date we cannot stand behind.
                </p>
                <Link
                  href="/hajj-umrah"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11.5px] font-semibold text-emerald-900 transition hover:bg-emerald-50"
                >
                  View all Hajj &amp; Umrah packages <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* Visa grid */}
      <section className="border-y border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">Visa services</p>
            <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">
              Visa files for {VISA_COUNTRIES.length} countries, prepared and tracked
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
              Clear requirements, a document checklist for every application, and honest processing windows. Start the
              file before you lock in flights — embassy timing drives the plan.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {VISA_COUNTRIES.map((country) => (
              <Link
                key={country.name}
                href={`/visas?country=${encodeURIComponent(country.name)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[12px] font-semibold text-slate-700 transition hover:border-primary/30 hover:text-primary"
              >
                {country.name}
                {country.note ? (
                  <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-700">
                    {country.note}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-[11.5px] leading-5 text-slate-500">
            France, Germany, Italy and Spain are handled as individual Schengen-state visa applications — each with its
            own appointment and checklist. Maldives is visa on arrival for Bangladeshi passport holders, so there is no
            file to prepare; we still check your passport validity and return ticket before you fly.
          </p>
          <Link
            href="/contact?interest=Visa%20service"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
          >
            Start a visa enquiry <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* How booking works */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">How booking works</p>
          <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">No checkout. No surprises. A person confirms everything.</h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-slate-500">
            We don&apos;t take payment online. Every booking follows the same four steps, with the numbers in writing
            before money moves.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-[13px] font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink">{step.title}</h3>
              <p className="mt-1 text-[11.5px] leading-5 text-slate-500">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Policies summary */}
      <section className="border-y border-slate-200 bg-page">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">Policies</p>
              <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">The rules, in plain language</h2>
              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
                The same terms the desk will read back to you before you book — written here so you can check them any
                time.
              </p>
            </div>
            <Link href="/policies" className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-primary hover:underline">
              Read the full policies <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {POLICY_CARDS.map(({ title, href, icon: Icon, points }) => (
              <Link
                key={title}
                href={href}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-[13.5px] font-semibold text-ink group-hover:text-primary">{title}</h3>
                <ul className="mt-2 space-y-1.5">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[11.5px] leading-5 text-slate-500">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-slate-500">
            <CreditCard className="h-3.5 w-3.5 text-emerald-500" /> Deposits and milestones by bKash, Nagad or bank
            transfer — every payment receipted in writing.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/15 bg-gradient-to-r from-primary/10 via-white to-accent/10 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="max-w-xl text-[24px] font-bold tracking-tight text-ink">Tell us the trip. We&apos;ll bring the options.</h2>
            <p className="mt-1.5 max-w-xl text-[12px] leading-5 text-slate-500">
              No-obligation quote from the Feni desk — call, message on WhatsApp, or drop by the office. {SITE_HOURS}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={waLink("Assalamu Alaikum! I want to ask about a trip.", whatsapp)}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp us
            </a>
            <a
              href={`tel:${settings.phone.replace(/[\s-]/g, "")}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
            >
              <Phone className="h-3.5 w-3.5" /> Call {settings.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
