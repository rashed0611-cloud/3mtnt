/**
 * Verified business facts for the public website.
 *
 * These values were confirmed by the owner and override anything hard-coded
 * in older public pages or stored in fallback seed data: the business is in
 * Feni (not Dhaka), keeps one set of office hours, and takes enquiries only —
 * never payment — through this website.
 */

export const SITE_PHONE_DISPLAY = "+880 1859-180732";
export const SITE_WHATSAPP_NUMBER = "8801859180732";
export const SITE_EMAIL = "hello@3mtnt.com";
export const SITE_ADDRESS = "116, Feni Garden City, Feni, Bangladesh";
export const SITE_CITY_LINE = "Feni · Bangladesh";
export const SITE_HOURS = "Sat–Thu, 9:00 am – 7:00 pm";
export const SITE_HOURS_LONG = "Saturday – Thursday, 9:00 am – 7:00 pm";

/** Build a wa.me link with a pre-filled message. */
export function waLink(message: string, number: string = SITE_WHATSAPP_NUMBER): string {
  const digits = (number || SITE_WHATSAPP_NUMBER).replace(/\D/g, "") || SITE_WHATSAPP_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** The 24 countries the visa desk prepares files for. */
export const VISA_COUNTRIES: { name: string; note?: string }[] = [
  { name: "UAE" },
  { name: "Thailand" },
  { name: "Malaysia" },
  { name: "Singapore" },
  { name: "Indonesia" },
  { name: "Maldives", note: "On arrival" },
  { name: "India" },
  { name: "China" },
  { name: "Japan" },
  { name: "South Korea" },
  { name: "USA" },
  { name: "UK" },
  { name: "Canada" },
  { name: "Australia" },
  { name: "France" },
  { name: "Germany" },
  { name: "Italy" },
  { name: "Spain" },
  { name: "Turkey" },
  { name: "Egypt" },
  { name: "Vietnam" },
  { name: "Philippines" },
  { name: "Sri Lanka" },
  { name: "Nepal" },
];

/**
 * Trip length in days for a Hajj/Umrah package, derived from its stored
 * departure/return dates. The dates themselves are never printed on public
 * pages — departure dates are confirmed on enquiry.
 */
export function packageDays(departureDate: string, returnDate: string): number {
  const start = new Date(`${departureDate}T00:00:00Z`).getTime();
  const end = new Date(`${returnDate}T00:00:00Z`).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 0;
  return Math.round((end - start) / 86_400_000);
}
