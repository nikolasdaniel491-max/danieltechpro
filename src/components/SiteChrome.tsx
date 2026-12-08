import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, MessageCircle } from "lucide-react";
import Chatbot from "./Chatbot";

const WHATSAPP_URL = "https://wa.me/2349036870131";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export default function SiteChrome({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    h();
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "backdrop-blur-xl bg-[rgba(9,12,27,0.7)] border-b border-[rgba(79,142,247,0.18)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="group flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-lg border border-primary/30 bg-surface font-display text-sm font-bold text-primary">DS</span>
            <span className="font-display text-lg font-bold tracking-tight">
              Danny <span className="text-primary">Solution</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link text-sm font-medium" activeOptions={{ exact: n.to === "/" }}>
                {n.label}
              </Link>
            ))}
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Danny Solution at +234 903 687 0131"
            className="btn-ghost shrink-0 px-3 text-sm sm:px-4"
          >
            <MessageCircle size={16} />
            <span className="hidden sm:inline">WhatsApp</span>
            <span className="hidden lg:inline">+234 903 687 0131</span>
          </a>

          <button
            aria-label="Toggle menu"
            className="xl:hidden rounded-md p-2 text-foreground/80 hover:text-foreground"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden overflow-hidden border-t border-[rgba(79,142,247,0.18)] bg-[rgba(9,12,27,0.95)] backdrop-blur-xl"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {NAV.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-medium hover:bg-white/5"
                  >
                    {n.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="pt-20">{children}</main>

      <Footer />

      {/* Floating CTA */}
      <Link
        to="/contact"
        className="fixed bottom-6 left-6 z-30 hidden md:inline-flex btn-primary text-sm shadow-2xl"
      >
        Start a Project <ArrowRight size={16} />
      </Link>

      <Chatbot />
    </>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-[rgba(79,142,247,0.15)] bg-[#051127]/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-lg border border-primary/30 bg-surface font-display text-sm font-bold text-primary">DS</span>
            <span className="font-display text-lg font-bold">Danny Solution</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Clear, fast websites and digital systems designed to help businesses grow.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#4F8EF7]">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-muted-foreground hover:text-foreground">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#4F8EF7]">Contact</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp · +234 903 687 0131</a></li>
            <li><Link to="/contact" className="hover:text-foreground">Project enquiry form</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Danny Solution. 50+ projects delivered · 30+ happy clients · replies within 24 hours.
      </div>
    </footer>
  );
}
