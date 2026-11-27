"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Compass, Menu, MessageCircle, Phone, X } from "lucide-react";
import { LanguageMenu } from "@/components/public/language-menu";
import { toMediaDisplayUrl } from "@/lib/media-url";
import { SITE_CITY_LINE, SITE_PHONE_DISPLAY, waLink } from "@/lib/site-facts";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Holidays", href: "/tours" },
  { label: "Hajj & Umrah", href: "/hajj-umrah" },
  { label: "Visa", href: "/visas" },
  { label: "Policies", href: "/policies" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({
  siteName = "3M Tours & Travels",
  signedIn = false,
  logoUrl = "",
  logoText = "3M",
  phone = "",
  whatsapp = "",
}: {
  siteName?: string;
  signedIn?: boolean;
  logoUrl?: string;
  logoText?: string;
  tagline?: string;
  phone?: string;
  whatsapp?: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const phoneDisplay = phone || SITE_PHONE_DISPLAY;
  const phoneHref = `tel:${phoneDisplay.replace(/[\s-]/g, "")}`;
  const chatHref = waLink("Assalamu Alaikum! I want to ask about a trip.", whatsapp || phoneDisplay);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteName} home`}>
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={toMediaDisplayUrl(logoUrl)} alt={siteName} className="h-10 w-auto max-w-[170px] object-contain" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-strong text-white shadow-sm">
              {logoText ? <span className="text-[11px] font-bold tracking-tight">{logoText}</span> : <Compass className="h-5 w-5" />}
            </span>
          )}
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-ink">{siteName}</span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-400">{SITE_CITY_LINE}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {LINKS.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3 py-2 text-[12.5px] font-medium transition",
                  active ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-100 hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a href={phoneHref} className="inline-flex items-center gap-1.5 px-1 text-[12.5px] font-semibold text-ink transition hover:text-primary">
            <Phone className="h-3.5 w-3.5 text-primary" /> {phoneDisplay}
          </a>
          <LanguageMenu />
          <Link
            href={signedIn ? "/admin" : "/login"}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[12px] font-semibold text-white shadow-sm transition hover:bg-primary-strong"
          >
            {signedIn ? "My workspace" : "Sign in"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <LanguageMenu />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {[
              { label: "Holiday packages", href: "/tours" },
              { label: "Hajj & Umrah", href: "/hajj-umrah" },
              { label: "Visa services", href: "/visas" },
              { label: "Policies", href: "/policies" },
              { label: "Contact & office hours", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 grid gap-2 border-t border-slate-100 pt-3">
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-[12.5px] font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Call {phoneDisplay}
            </a>
            <a
              href={chatHref}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[12.5px] font-semibold text-emerald-700"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
            <Link
              href={signedIn ? "/admin" : "/login"}
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-[12.5px] font-semibold text-slate-600"
            >
              {signedIn ? "My workspace" : "Sign in"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
