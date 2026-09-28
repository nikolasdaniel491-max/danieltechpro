import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Globe, Cog, Bot, ShoppingCart, Palette, TrendingUp, Check, Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Daniel Tech" },
      { name: "description", content: "Web design, Odoo ERP, AI automation, eCommerce, Framer & no-code, and digital growth strategy under one roof." },
      { property: "og:title", content: "Services — Daniel Tech" },
      { property: "og:description", content: "Six services that ship faster and convert better." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

const SERVICES = [
  { icon: Globe, title: "Web Design & Development", desc: "Modern, responsive websites built for performance and conversions.", bullets: ["Custom UI/UX Design", "Responsive & Mobile-First", "Fast Loading & SEO-Ready"] },
  { icon: Cog, title: "Odoo ERP Development", desc: "Full Odoo business solutions tailored to your workflow.", bullets: ["Custom Odoo Modules", "Odoo Implementation", "Business Process Automation"] },
  { icon: Bot, title: "AI Automation & Agents", desc: "Smart AI systems that work for your business 24/7.", bullets: ["AI Chatbots & Assistants", "Workflow Automation", "AI-Powered Lead Generation"] },
  { icon: ShoppingCart, title: "eCommerce & Google Merchant", desc: "Build and scale your online store with expert setup.", bullets: ["Google Merchant Center Setup", "Product Feed Optimization", "Shopify & WooCommerce Stores"] },
  { icon: Palette, title: "Framer & No-Code Design", desc: "Stunning, animated websites built in Framer and no-code platforms.", bullets: ["Framer Website Design", "Webflow & Squarespace", "CMS Integration"] },
  { icon: TrendingUp, title: "Digital Growth Strategy", desc: "Data-driven strategies to grow your brand online.", bullets: ["SEO Strategy", "Conversion Optimization", "Online Presence Audit"] },
];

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
            Six focused services. One promise: ship faster, look better, convert higher.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <div className="glass card-hover flex h-full flex-col p-7">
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

const FAQS = [
  { q: "How long does a typical project take?", a: "Most websites ship in 2–4 weeks. Odoo implementations and AI builds typically run 3–8 weeks depending on scope. You'll get a clear timeline before we start." },
  { q: "How much do your services cost?", a: "Projects start at $500 for landing pages and scale up based on complexity. Most full builds land between $1,000–$5,000. Send your brief and we'll quote within 24 hours." },
  { q: "Do you offer support after launch?", a: "Yes. Every project includes 30 days of free post-launch support, plus optional monthly care plans for hosting, updates, and ongoing improvements." },
  { q: "Can you work with my existing team?", a: "Absolutely. We collaborate with in-house designers, developers, and marketers — and we use Slack, Notion, Linear, or whatever your team already runs on." },
  { q: "Which platforms do you build on?", a: "Web: Framer, Webflow, WordPress, Shopify, custom React. ERP: Odoo 16/17. AI: OpenAI, Anthropic, n8n, Make, custom agents. We pick the right tool for your goals." },
  { q: "Do you work with international clients?", a: "Yes — we've shipped for founders across 4 continents. All work is delivered remotely with async-friendly check-ins around your timezone." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-4xl px-6 pb-24">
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
        <Link to="/contact" className="btn-primary">Still have questions? Let's Talk <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
