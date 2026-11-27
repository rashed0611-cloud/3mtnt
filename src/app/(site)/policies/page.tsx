import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Banknote, CalendarX2, FileText, Landmark, MessageCircle, Wallet } from "lucide-react";
import { getPublicDatabase } from "@/lib/db/public";
import { SITE_HOURS, waLink } from "@/lib/site-facts";

export const metadata: Metadata = {
  title: "Booking, payment & cancellation policies",
  description:
    "How booking works at 3M Tours & Travels: enquiry-based booking, bKash, Nagad and bank transfer payments with written receipts, free holiday cancellation up to 7 days before departure, and visa refunds that follow embassy policy.",
};

const BOOKING_POINTS = [
  "All bookings are enquiry-based. We do not sell or take payment online.",
  "Nothing is booked until a specialist has confirmed live availability and sent you a written quote.",
  "Your booking is confirmed when the 30% deposit is received; the balance follows the milestone schedule in your quote.",
  "On holiday packages, the child rate is 65% of the adult price.",
  "Names and travel documents must match your passport exactly — we check them with you before ticketing.",
];

const PAYMENT_POINTS = [
  { label: "bKash", text: "Pay deposits and milestones by bKash." },
  { label: "Nagad", text: "Pay deposits and milestones by Nagad." },
  { label: "Bank transfer", text: "Transfer to the company account." },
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

export default async function PoliciesPage() {
  const db = await getPublicDatabase();
  const phone = db.settings.phone;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-primary/10 via-page to-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-[10.5px] text-slate-400" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span>/</span>
            <span className="text-slate-600">Policies</span>
          </nav>
          <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">Policies</p>
          <h1 className="mt-1.5 max-w-2xl text-[30px] font-bold tracking-tight text-ink sm:text-[36px]">
            The rules, in plain language
          </h1>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-slate-500">
            The same terms the desk will read back to you before you book — written here so you can check them any time.
            No checkout, no surprises: a person confirms everything.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { label: "Booking policy", href: "#booking" },
              { label: "Payment options", href: "#payment" },
              { label: "Cancellation & refunds", href: "#cancellation" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11.5px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">How booking works</p>
        <h2 className="mt-1.5 text-[24px] font-bold tracking-tight text-ink">No checkout. No surprises. A person confirms everything.</h2>
        <p className="mt-1.5 max-w-2xl text-[12.5px] leading-6 text-slate-500">
          We don&apos;t take payment online. Every booking follows the same four steps, with the numbers in writing before
          money moves.
        </p>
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

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <article id="booking" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">Booking policy</h2>
            <ul className="mt-3 space-y-2.5">
              {BOOKING_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <article id="payment" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Wallet className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">Payment options</h2>
            <ul className="mt-3 space-y-2.5">
              {PAYMENT_POINTS.map((point) => (
                <li key={point.label} className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                  <Banknote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span><strong className="font-semibold text-ink">{point.label}</strong> — {point.text}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                Every payment — deposit, milestone or balance — gets a written receipt. Keep it; it is your proof of payment.
              </li>
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                All amounts are in Bangladeshi taka (BDT / ৳).
              </li>
            </ul>
          </article>

          <article id="cancellation" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CalendarX2 className="h-5 w-5" />
            </span>
            <h2 className="mt-3 text-[16px] font-bold tracking-tight text-ink">Cancellation &amp; refunds</h2>
            <ul className="mt-3 space-y-2.5">
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                Holiday packages: free cancellation up to 7 days before departure.
              </li>
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                Visas: refunds follow the embassy policy for that country.
              </li>
              <li className="flex items-start gap-2 text-[12px] leading-5 text-slate-600">
                <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Hajj &amp; Umrah: payments are made in the 30% / 40% / 30% milestones set out in your written quote.
              </li>
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-primary/15 bg-gradient-to-r from-primary/10 via-white to-accent/10 px-6 py-8 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="max-w-xl text-[22px] font-bold tracking-tight text-ink">Questions about a booking?</h2>
            <p className="mt-1.5 text-[12px] text-slate-500">
              Call {phone} or message the Feni desk on WhatsApp — {SITE_HOURS}.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={waLink("Assalamu Alaikum! I have a question about booking and payment policies.")}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp us
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-[12px] font-semibold text-slate-600 transition hover:border-primary/30 hover:text-primary"
            >
              Contact page <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
