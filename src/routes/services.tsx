import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Globe, Cog, Bot, ShoppingCart, Palette, TrendingUp, Check, Plus, Minus, Mail } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { IMAGES, PageBanner, ProcessVisual } from "@/components/Visuals";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Website Redesign & Services — Daniel Digital Studio" },
      { name: "description", content: "Website redesigns that turn visitors into customers, alongside web development, Odoo, AI automation, and eCommerce services." },
      { property: "og:title", content: "Website Redesign & Services — Daniel Digital Studio" },
      { property: "og:description", content: "Website redesigns that turn visitors into customers, built by Nikolas Daniel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const WEB_DESIGN = { icon: Globe, title: "Web Design & Development", desc: "Modern, responsive websites built for performance and conversions.", bullets: ["Custom UI/UX Design", "Responsive & Mobile-First", "Fast Loading & SEO-Ready"] };

const SERVICES = [
  { icon: Cog, title: "Odoo ERP Development", desc: "Full Odoo business solutions tailored to your workflow.", bullets: ["Custom Odoo Modules", "Odoo Implementation", "Business Process Automation"] },
  { icon: Bot, title: "AI Automation & Agents", desc: "Smart AI systems that work for your business 24/7.", bullets: ["AI Chatbots & Assistants", "Workflow Automation", "AI-Powered Lead Generation"] },
  { icon: ShoppingCart, title: "eCommerce & Google Merchant", desc: "Build and scale your online store with expert setup.", bullets: ["Google Merchant Center Setup", "Product Feed Optimization", "Shopify & WooCommerce Stores"] },
  { icon: Palette, title: "Framer & No-Code Design", desc: "Stunning, animated websites built in Framer and no-code platforms.", bullets: ["Framer Website Design", "Webflow & Squarespace", "CMS Integration"] },
  { icon: TrendingUp, title: "Digital Growth Strategy", desc: "Data-driven strategies to grow your brand online.", bullets: ["SEO Strategy", "Conversion Optimization", "Online Presence Audit"] },
];

const REDESIGN_INCLUDES = [
  "Homepage redesign mockup",
  "Clearer navigation",
  "Faster mobile design",
  "Booking and contact flow",
  "SEO basics preserved",
];

const REDESIGN_STEPS = ["Free redesign audit", "Homepage mockup", "Full redesign", "Launch and check"];

function Services() {
  return (
    <div>
      <section className="px-6 pt-16 pb-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            <span className="relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4F8EF7] to-transparent shadow-[0_0_16px_#4F8EF7]" />
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Clear digital services, focused on better websites and stronger customer journeys.
          </p>
        </Reveal>
      </section>

      <div className="pb-14">
        <PageBanner src={IMAGES.webDesign} alt="A modern small-business website being designed on a laptop" caption="Premium-looking websites, with the next step obvious on every screen." />
      </div>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <div className="glass card-hover grid gap-6 p-7 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#4F8EF7]/20 to-[#6C63FF]/20 text-[#4F8EF7]">
              <WEB_DESIGN.icon size={24} />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">{WEB_DESIGN.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{WEB_DESIGN.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/90">
                {WEB_DESIGN.bullets.map((bullet) => <li key={bullet} className="flex items-center gap-2"><Check size={15} className="text-primary" />{bullet}</li>)}
              </ul>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
              Get Started <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>

        <WebsiteRedesign />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass card-hover group flex h-full flex-col overflow-hidden p-7">
                <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/9] overflow-hidden">
                  <img src={[IMAGES.dashboard, IMAGES.coding, IMAGES.store, IMAGES.wireframe, IMAGES.planning][i]} alt={s.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/70 via-transparent to-transparent" />
                </div>
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-[#4F8EF7]/20 to-[#6C63FF]/20 text-[#4F8EF7]">
                  <s.icon size={24} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check size={16} className="mt-0.5 text-[#4F8EF7]" />
                      <span className="text-foreground/90">{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 mt-auto">
                  <Link to="/contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F8EF7] hover:gap-2.5 transition-all">
                    Get Started <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FAQ />
    </div>
  );
}

function WebsiteRedesign() {
  return (
    <Reveal delay={0.05}>
      <section className="mt-10 scroll-mt-24 border-y border-border py-12 md:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Website Redesign</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-5xl">Your Website, Redesigned to Sell</h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
              I redesign slow, outdated websites into fast, clear sites that turn visitors into customers — in 2-4 weeks.
            </p>

            <h3 className="mt-8 font-display text-lg font-bold">What’s included</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {REDESIGN_INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground/90">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary" />{item}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-lg font-bold">The process</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {REDESIGN_STEPS.map((step, index) => (
                <li key={step} className="flex items-center gap-3 border-l-2 border-primary/40 py-2 pl-3 text-sm">
                  <span className="font-display font-bold text-primary">{index + 1}</span>{step}
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="mailto:nikolasdaniel491@gmail.com?subject=Free%20redesign%20audit"     className="btn-primary">
                <Mail size={16} /> Get a Free Redesign Audit
              </a>
              <a href="/contact#project-form" className="text-sm font-semibold text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">
                Use the contact form
              </a>
            </div>
          </div>

          <div className="glass p-4 md:p-5">
            <div className="flex items-center gap-2 border-b border-border pb-3 text-xs text-muted-foreground">
              <span className="flex gap-1.5" aria-hidden="true"><i className="h-2.5 w-2.5 rounded-full bg-primary/70" /><i className="h-2.5 w-2.5 rounded-full bg-accent/70" /><i className="h-2.5 w-2.5 rounded-full bg-muted-foreground/50" /></span>
              <span className="ml-2">Homepage redesign preview</span>
            </div>
            <div className="mt-4 overflow-hidden rounded-lg border border-border bg-background">
              <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-primary">Your Brand</span>
                <div className="hidden gap-4 text-[11px] text-muted-foreground sm:flex"><span>Home</span><span>Services</span><span>About</span><span>Contact</span></div>
              </div>
              <div className="grid min-h-60 gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-center md:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">A clearer first impression</p>
                  <p className="mt-3 font-display text-2xl font-bold leading-tight">Make your next step simple.</p>
                  <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">Clear message. Easy navigation. A direct path to get in touch.</p>
                  <span className="mt-5 inline-flex rounded-md bg-primary px-3 py-2 text-[11px] font-semibold text-primary-foreground">Book a call</span>
                </div>
                <div className="relative h-28 w-28 overflow-hidden rounded-lg border border-primary/20 bg-surface text-center text-[10px] font-semibold text-muted-foreground sm:h-32 sm:w-32">
                  <img src={IMAGES.mobile} alt="Mobile website design on a phone" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

const FAQS = [
  { q: "How long does a typical project take?", a: "Website redesigns take 2–4 weeks. Other projects are scoped individually, with a clear timeline agreed before work begins." },
  { q: "How much do your services cost?", a: "Pricing depends on the work involved. Share your brief and Nikolas Daniel will reply within 24 hours." },
  { q: "Do you offer support after launch?", a: "Yes. Post-launch support and ongoing care options can be included in the project scope." },
  { q: "Can you work with my existing team?", a: "Absolutely. We collaborate with in-house designers, developers, and marketers — and we use Slack, Notion, Linear, or whatever your team already runs on." },
  { q: "Which platforms do you build on?", a: "Web: Framer, Webflow, WordPress, Shopify, and custom builds. ERP: Odoo. AI: OpenAI, Anthropic, n8n, Make, and custom agents. We pick the right tool for your goals." },
  { q: "Do you work with international clients?", a: "Yes — we work with clients internationally. All work is delivered remotely with async-friendly check-ins around your timezone." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="pb-20">
        <ProcessVisual />
      </div>
      <Reveal>
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#4F8EF7]">FAQ</p>
          <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">Frequently Asked Questions</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Everything you need to know before getting started.</p>
        </div>
      </Reveal>
      <div className="mt-12 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className={`glass overflow-hidden transition ${isOpen ? "ring-1 ring-[#4F8EF7]/50 shadow-[0_0_30px_rgba(79,142,247,0.15)]" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display text-base font-semibold md:text-lg">{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-12 text-center">
          <a href="mailto:nikolasdaniel491@gmail.com" className="btn-primary"><Mail size={16} /> Email Nikolas Daniel</a>
      </div>
    </section>
  );
}
