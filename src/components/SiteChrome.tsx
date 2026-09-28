import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Chatbot from "./Chatbot";
import IntroLoader from "./IntroLoader";
import logo from "@/assets/daniel-tech-logo.png";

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
      <IntroLoader />
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "backdrop-blur-xl bg-[rgba(9,12,27,0.7)] border-b border-[rgba(79,142,247,0.18)]" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="group flex items-center gap-2.5">
            <img
              src={logo}
              alt="Daniel Tech logo"
              width={1024}
              height={1024}
              className="h-11 w-11 object-contain drop-shadow-[0_0_18px_rgba(79,142,247,0.55)]"
            />
            <span className="font-display text-lg font-bold tracking-tight">
              Daniel <span className="text-primary">Tech</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="nav-link text-sm font-medium" activeOptions={{ exact: n.to === "/" }}>
                {n.label}
              </Link>
            ))}
          </nav>

          <button
            aria-label="Toggle menu"
            className="md:hidden rounded-md p-2 text-foreground/80 hover:text-foreground"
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
              className="md:hidden overflow-hidden border-t border-[rgba(79,142,247,0.18)] bg-[rgba(9,12,27,0.95)] backdrop-blur-xl"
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
            <img src={logo} alt="Daniel Tech" width={1024} height={1024} loading="lazy" className="h-12 w-12 object-contain" />
            <span className="font-display text-lg font-bold">Daniel Tech</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            We design, build and automate digital experiences that drive real business growth.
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
            <li><a href="mailto:danielagency528@gmail.com" className="hover:text-foreground">danielagency528@gmail.com</a></li>
            <li><a href="https://www.fiverr.com/sellers/danielgabriel0" target="_blank" rel="noreferrer" className="hover:text-foreground">Fiverr · danielgabriel0</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Daniel Tech. Crafted with care.
      </div>
    </footer>
  );
}
