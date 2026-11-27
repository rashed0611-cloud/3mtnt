"use client";

import { useState } from "react";
import { FileCheck2, Hotel, Landmark, MessageCircle, Palmtree, Plane } from "lucide-react";
import { waLink } from "@/lib/site-facts";
import { cn, formatMoney } from "@/lib/utils";

const TABS = [
  { key: "holidays", label: "Holidays", icon: Palmtree },
  { key: "flights", label: "Flights", icon: Plane },
  { key: "hotels", label: "Hotels", icon: Hotel },
  { key: "visa", label: "Visa", icon: FileCheck2 },
  { key: "hajj", label: "Hajj & Umrah", icon: Landmark },
] as const;

type TabKey = (typeof TABS)[number]["key"];

export type HajjOption = { id: string; title: string; days: number; price: number };

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 text-[12.5px] font-medium text-ink outline-none transition focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/10";
const labelClass = "mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500";
const buttonClass =
  "inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-6 text-[12.5px] font-semibold text-white shadow-sm transition hover:bg-primary-strong lg:w-auto";

function monthLabel(value: string) {
  if (!value) return "Not decided yet";
  const date = new Date(`${value}-01T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function dateLabel(value: string) {
  if (!value) return "Not decided yet";
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

/**
 * OTA-style tabbed enquiry widget. The desk takes no payment online, so every
 * tab ends the same way: WhatsApp opens with the request pre-filled, and a
 * specialist replies with live availability and a written quote.
 */
export function TravelSearch({
  hotelLocations,
  holidayDestinations,
  visaCountries,
  hajjPackages = [],
  whatsapp = "",
  className,
}: {
  hotelLocations: string[];
  holidayDestinations: string[];
  visaCountries: string[];
  hajjPackages?: HajjOption[];
  whatsapp?: string;
  className?: string;
}) {
  const [tab, setTab] = useState<TabKey>("holidays");

  const [holidayDestination, setHolidayDestination] = useState("");
  const [holidayMonth, setHolidayMonth] = useState("");
  const [holidayTravellers, setHolidayTravellers] = useState("2 adults");

  const [flightFrom, setFlightFrom] = useState("");
  const [flightTo, setFlightTo] = useState("");
  const [flightDepart, setFlightDepart] = useState("");
  const [flightReturn, setFlightReturn] = useState("");
  const [flightPassengers, setFlightPassengers] = useState("1 adult");
  const [flightCabin, setFlightCabin] = useState("Economy");

  const [hotelPlace, setHotelPlace] = useState("");
  const [hotelCheckIn, setHotelCheckIn] = useState("");
  const [hotelCheckOut, setHotelCheckOut] = useState("");
  const [hotelRooms, setHotelRooms] = useState("1 room");
  const [hotelGuests, setHotelGuests] = useState("2 guests");

  const [visaCountry, setVisaCountry] = useState("");
  const [visaApplicants, setVisaApplicants] = useState("1 applicant");
  const [visaDate, setVisaDate] = useState("");

  const [hajjPackageId, setHajjPackageId] = useState("");
  const [hajjPilgrims, setHajjPilgrims] = useState("1 pilgrim");

  function openWhatsApp(lines: string[]) {
    window.open(waLink(lines.join("\n"), whatsapp), "_blank", "noopener,noreferrer");
  }

  function submitHolidays(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! I would like holiday quotes from 3M Tours & Travels.",
      `Destination: ${holidayDestination || "Please advise me"}`,
      `Travel month: ${monthLabel(holidayMonth)}`,
      `Travellers: ${holidayTravellers}`,
    ]);
  }

  function submitFlights(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! Please check flight fares for me.",
      `Flying from: ${flightFrom || "—"}`,
      `Flying to: ${flightTo || "—"}`,
      `Departure date: ${dateLabel(flightDepart)}`,
      `Return date: ${flightReturn ? dateLabel(flightReturn) : "One way / not decided"}`,
      `Passengers: ${flightPassengers}`,
      `Cabin: ${flightCabin}`,
    ]);
  }

  function submitHotels(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! Please send me hotel options.",
      `City or destination: ${hotelPlace || "Please advise me"}`,
      `Check-in: ${dateLabel(hotelCheckIn)}`,
      `Check-out: ${dateLabel(hotelCheckOut)}`,
      `Rooms: ${hotelRooms}`,
      `Guests: ${hotelGuests}`,
    ]);
  }

  function submitVisa(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    openWhatsApp([
      "Assalamu Alaikum! I want to ask about a visa.",
      `Country: ${visaCountry || "Please advise me"}`,
      `Applicants: ${visaApplicants}`,
      `Planned travel date: ${dateLabel(visaDate)}`,
    ]);
  }

  function submitHajj(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pkg = hajjPackages.find((item) => item.id === hajjPackageId);
    openWhatsApp([
      "Assalamu Alaikum! I want to enquire about a Hajj / Umrah package.",
      `Package: ${pkg ? `${pkg.title} — ${pkg.days} days — ${formatMoney(pkg.price, "BDT", 0)} per pilgrim` : "Not sure yet — please advise me"}`,
      `Pilgrims: ${hajjPilgrims}`,
    ]);
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_24px_70px_-32px_rgba(15,23,42,0.5)] sm:p-4",
        className,
      )}
    >
      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3" role="tablist" aria-label="Travel enquiry">
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11.5px] font-semibold transition",
              tab === key ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-ink",
            )}
          >
            <Icon className="h-3.5 w-3.5" /> {label}
          </button>
        ))}
      </div>

      <div className="pt-3">
        {tab === "holidays" ? (
          <form onSubmit={submitHolidays} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-holiday-destination">Destination</label>
              <select
                id="wa-holiday-destination"
                value={holidayDestination}
                onChange={(event) => setHolidayDestination(event.target.value)}
                className={inputClass}
              >
                <option value="">Somewhere else — advise me</option>
                {holidayDestinations.map((destination) => (
                  <option key={destination} value={destination}>{destination}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-holiday-month">Travel month</label>
              <input
                id="wa-holiday-month"
                type="month"
                value={holidayMonth}
                onChange={(event) => setHolidayMonth(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-holiday-travellers">Travellers</label>
              <select
                id="wa-holiday-travellers"
                value={holidayTravellers}
                onChange={(event) => setHolidayTravellers(event.target.value)}
                className={inputClass}
              >
                {["1 adult", "2 adults", "2 adults, 1 child", "2 adults, 2 children", "Group of 5+"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> Get holiday quotes on WhatsApp
              </button>
            </div>
          </form>
        ) : null}

        {tab === "flights" ? (
          <form onSubmit={submitFlights} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="wa-flight-from">Flying from</label>
              <input
                id="wa-flight-from"
                type="text"
                value={flightFrom}
                onChange={(event) => setFlightFrom(event.target.value)}
                placeholder="e.g. Dhaka"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-to">Flying to</label>
              <input
                id="wa-flight-to"
                type="text"
                value={flightTo}
                onChange={(event) => setFlightTo(event.target.value)}
                placeholder="e.g. Dubai"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-cabin">Cabin</label>
              <select
                id="wa-flight-cabin"
                value={flightCabin}
                onChange={(event) => setFlightCabin(event.target.value)}
                className={inputClass}
              >
                {["Economy", "Premium economy", "Business"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-depart">Departure date</label>
              <input
                id="wa-flight-depart"
                type="date"
                value={flightDepart}
                onChange={(event) => setFlightDepart(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-return">Return date (optional)</label>
              <input
                id="wa-flight-return"
                type="date"
                value={flightReturn}
                onChange={(event) => setFlightReturn(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-flight-passengers">Passengers</label>
              <select
                id="wa-flight-passengers"
                value={flightPassengers}
                onChange={(event) => setFlightPassengers(event.target.value)}
                className={inputClass}
              >
                {["1 adult", "2 adults", "3 adults", "Family (adults + children)", "Group of 5+"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end sm:col-span-2 lg:col-span-3 lg:justify-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> Ask for flight fares on WhatsApp
              </button>
            </div>
          </form>
        ) : null}

        {tab === "hotels" ? (
          <form onSubmit={submitHotels} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="wa-hotel-place">City or destination</label>
              <select
                id="wa-hotel-place"
                value={hotelPlace}
                onChange={(event) => setHotelPlace(event.target.value)}
                className={inputClass}
              >
                <option value="">Anywhere — advise me</option>
                {hotelLocations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-rooms">Rooms</label>
              <select
                id="wa-hotel-rooms"
                value={hotelRooms}
                onChange={(event) => setHotelRooms(event.target.value)}
                className={inputClass}
              >
                {["1 room", "2 rooms", "3 rooms", "4+ rooms"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-guests">Guests</label>
              <select
                id="wa-hotel-guests"
                value={hotelGuests}
                onChange={(event) => setHotelGuests(event.target.value)}
                className={inputClass}
              >
                {["1 guest", "2 guests", "3 guests", "4 guests", "5+ guests"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-checkin">Check-in</label>
              <input
                id="wa-hotel-checkin"
                type="date"
                value={hotelCheckIn}
                onChange={(event) => setHotelCheckIn(event.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hotel-checkout">Check-out</label>
              <input
                id="wa-hotel-checkout"
                type="date"
                value={hotelCheckOut}
                onChange={(event) => setHotelCheckOut(event.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> Ask for hotel options on WhatsApp
              </button>
            </div>
          </form>
        ) : null}

        {tab === "visa" ? (
          <form onSubmit={submitVisa} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-visa-country">Country</label>
              <select
                id="wa-visa-country"
                value={visaCountry}
                onChange={(event) => setVisaCountry(event.target.value)}
                className={inputClass}
              >
                <option value="">Please advise me</option>
                {visaCountries.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-visa-applicants">Applicants</label>
              <select
                id="wa-visa-applicants"
                value={visaApplicants}
                onChange={(event) => setVisaApplicants(event.target.value)}
                className={inputClass}
              >
                {["1 applicant", "2 applicants", "3 applicants", "Family application"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-visa-date">Planned travel date</label>
              <input
                id="wa-visa-date"
                type="date"
                value={visaDate}
                onChange={(event) => setVisaDate(event.target.value)}
                className={inputClass}
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> Ask about this visa on WhatsApp
              </button>
            </div>
          </form>
        ) : null}

        {tab === "hajj" ? (
          <form onSubmit={submitHajj} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="wa-hajj-package">Package</label>
              <select
                id="wa-hajj-package"
                value={hajjPackageId}
                onChange={(event) => setHajjPackageId(event.target.value)}
                className={inputClass}
              >
                <option value="">Not sure yet — advise me</option>
                {hajjPackages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title} — {pkg.days} days — {formatMoney(pkg.price, "BDT", 0)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="wa-hajj-pilgrims">Pilgrims</label>
              <select
                id="wa-hajj-pilgrims"
                value={hajjPilgrims}
                onChange={(event) => setHajjPilgrims(event.target.value)}
                className={inputClass}
              >
                {["1 pilgrim", "2 pilgrims", "3 pilgrims", "4 pilgrims", "Family / group of 5+"].map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button type="submit" className={buttonClass}>
                <MessageCircle className="h-3.5 w-3.5" /> Enquire about this package on WhatsApp
              </button>
            </div>
          </form>
        ) : null}
      </div>

      <p className="mt-3 border-t border-slate-100 pt-2.5 text-[10.5px] leading-4 text-slate-400">
        Submitting opens WhatsApp with your request pre-filled — no account, no online payment. A specialist replies with
        availability and a written quote.
      </p>
    </div>
  );
}
