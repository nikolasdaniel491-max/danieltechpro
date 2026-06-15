import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Globe, Cog, Bot, ShoppingCart, Palette, TrendingUp, Check, Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Danny Solutions" },
      { name: "description", content: "Web design, Odoo ERP, AI automation, eCommerce, Framer & no-code, and digital growth strategy under one roof." },
      { property: "og:title", content: "Services — Danny Solutions" },
      { property: "og:description", content: "Six services that ship faster and convert better." },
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
    </div>
  );
}
