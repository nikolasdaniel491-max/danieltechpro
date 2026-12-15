import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Menu, X } from "lucide-react";

export const EMAIL = "nikolasdaniel491@gmail.com";
const EMAIL_URL = `mailto:${EMAIL}`;
export const BOOK_CALL_HREF =
  EMAIL_URL +
  "?subject=" +
  encodeURIComponent("Book a call - Daniel Digital Studio") +
  "&body=" +
  encodeURIComponent(
    "Hi Nikolas,\n\nI would like to book a call.\n\nName:\nBusiness:\nWebsite:\nWhat I want help with:\nPreferred day/time:\nTimezone:\n\nThanks,\n",
  );

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/testimonials", label: "Feedback" },
  { to: "/contact", label: "Contact" },
] as const;

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Daniel Digital Studio home">
      <span className="display flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-500 text-xl font-extrabold text-white">
        D
      </span>
      <span className="leading-tight">
        <span className="display block text-base font-bold text-white sm:text-lg">Daniel Digital Studio</span>
        <span className="block text-xs font-medium text-white/60">by Nikolas Daniel</span>
      </span>
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="bg-cream px-5 pb-20 pt-4 sm:px-8">
      <div className="grain-dark mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-7 py-14 text-center text-white sm:px-12 sm:py-16">
        <p className="eyebrow eyebrow-light justify-center">Book a call or start with an email</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold leading-[1.05] sm:text-5xl">
          Ready for a website that works harder?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70">
          Book a call by email with a preferred day and time, or send a few lines about your business. I will reply personally.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={BOOK_CALL_HREF} className="btn btn-primary">Book a call</a><a href={EMAIL_URL} className="btn btn-outline-light">
            <Mail className="h-4 w-4" /> {EMAIL}
          </a>
          <Link to="/contact" className="btn btn-outline-light">
            How contact works <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">      <a href="#main" className="skip-link">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
        <div className="wrap flex items-center justify-between gap-4 py-3.5">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="text-sm font-medium text-white/75 transition-colors hover:text-white"
                activeProps={{ className: "text-sm font-semibold text-teal-300" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href={BOOK_CALL_HREF} className="btn btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">Book a call</a><a href={EMAIL_URL} className="btn btn-outline-light hidden !px-5 !py-2.5 text-sm xl:inline-flex">
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open ? (
          <nav className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="display block border-b border-white/10 py-3.5 text-lg font-semibold text-white/90 last:border-0"
              >
                {n.label}
              </Link>
            ))}
            <a href={BOOK_CALL_HREF} className="btn btn-primary mt-5 w-full">Book a call</a><a href={EMAIL_URL} className="btn btn-outline-light mt-3 w-full">
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
          </nav>
        ) : null}
      </header>
      <main id="main">{children}</main>
      <footer className="bg-ink text-white">
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-white/65">
              I help small businesses look credible online, get found on Google, and turn visitors into customers.
            </p>
            <a href={BOOK_CALL_HREF} className="btn btn-primary mt-6">Book a call</a><br /><a href={EMAIL_URL} className="mt-4 inline-flex items-center gap-2 font-semibold text-teal-300 hover:text-teal-200">
              <Mail className="h-4 w-4" /> {EMAIL}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">Pages</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/75 transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/45">What I do</p>
            <ul className="mt-5 space-y-3 text-white/75">
              <li>Redesign package</li>
              <li>Grow package</li>
              <li>Local SEO</li>
              <li>Care package</li>
              <li>Booking and ordering paths</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-white/50">
            <p>Daniel Digital Studio. Run by Nikolas Daniel.</p>
            <p>Websites that turn visitors into customers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
