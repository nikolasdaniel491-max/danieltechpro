import { createFileRoute, Link } from "@tanstack/react-router";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Globe, Cog, Bot, ShoppingCart, Zap, Target, Shield, Star, ExternalLink, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import PlatformMarquee from "@/components/PlatformMarquee";
import heroImage from "@/assets/daniel-tech-hero.jpg";
import ecommerceImage from "@/assets/project-ecommerce.jpg";
import automationImage from "@/assets/project-automation.jpg";
import webDesignImage from "@/assets/project-web-design.jpg";
import merchantImage from "@/assets/project-merchant.jpg";

const FIVERR_URL = "https://www.fiverr.com/s/RVrrVG8";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Daniel Tech — Web Design, Odoo & AI Automation" },
      { name: "description", content: "We build digital experiences that drive real growth. Web design, Odoo development, and AI automation under one roof." },
      { property: "og:title", content: "Daniel Tech — Web Design, Odoo & AI Automation" },
      { property: "og:description", content: "We build digital experiences that drive real growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const SERVICES = [
  { icon: Globe, title: "Web Design & Development", desc: "High-converting, beautifully crafted sites built for speed and scale." },
  { icon: Cog, title: "Odoo ERP Solutions", desc: "Custom Odoo modules and implementation tailored to your workflow." },
  { icon: Bot, title: "AI Automation & Agents", desc: "Smart AI assistants and workflows that run your business 24/7." },
  { icon: ShoppingCart, title: "Google Merchant & eCommerce", desc: "Shopify, WooCommerce and Merchant Center setup, optimized to sell." },
];

const WHY = [
  { icon: Zap, title: "Fast Delivery", desc: "From kickoff to launch in weeks, not months — without cutting corners." },
  { icon: Target, title: "Results-Driven", desc: "Every pixel and workflow is built to move the metrics that matter." },
  { icon: Shield, title: "Trusted Worldwide", desc: "Founders across 4 continents trust us to ship their flagship work." },
];

const FEATURED_PROJECTS = [
  { title: "Nova Fashion Commerce", cat: "eCommerce", result: "Premium storefront designed to turn browsing into buying.", img: ecommerceImage },
  { title: "Atlas Operations", cat: "Odoo & AI", result: "One intelligent command center for sales, inventory, and approvals.", img: automationImage },
  { title: "Velocity Product Launch", cat: "Web Design", result: "A cinematic digital launch experience built for a global audience.", img: webDesignImage },
  { title: "Merchant Growth Suite", cat: "Google Merchant", result: "A refined commerce system built for discovery and conversion.", img: merchantImage },
  { title: "AI Workflow Studio", cat: "Automation", result: "Smart workflows that simplify daily operations and reporting.", img: automationImage },
  { title: "Digital Brand Platform", cat: "Development", result: "A fast, polished online presence designed to scale.", img: webDesignImage },
];

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden">
        <img src={heroImage} alt="Daniel Tech digital design workspace" width={1920} height={1088} className="absolute inset-0 -z-20 h-full w-full object-cover object-[66%_center]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,12,27,0.98)_0%,rgba(9,12,27,0.88)_42%,rgba(9,12,27,0.24)_78%,rgba(9,12,27,0.38)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(9,12,27,0.95)_0%,transparent_38%)]" />
        <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl items-center px-6 py-20">
          <div className="max-w-3xl text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(79,142,247,0.4)] bg-[rgba(79,142,247,0.08)] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#4F8EF7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F8EF7] blink-dot" /> Now booking Q3 projects
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              Daniel Tech Builds<br />
              Digital Experiences<br />
              That Drive <span className="bg-gradient-to-r from-[#4F8EF7] to-[#6C63FF] bg-clip-text text-transparent text-glow">Real Growth</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-foreground/75">
              Web Design · Development · AI Automation — All Under One Roof
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-6 font-display text-xl text-[#4F8EF7] md:text-2xl">
              <TypeAnimation
                sequence={[
                  "Website Designer", 2000,
                  "Odoo Developer", 2000,
                  "AI Automation Expert", 2000,
                  "Digital Creator", 2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                cursor
              />
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/portfolio" className="btn-primary">View Our Work <ArrowRight size={16} /></Link>
              <a href={FIVERR_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                Let's Talk on Fiverr <ExternalLink size={16} />
              </a>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto -mt-16 max-w-6xl px-6 md:-mt-20">
        <Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCounter end={3} suffix="+" label="Years Experience" />
            <StatCounter end={50} suffix="+" label="Projects Delivered" />
            <StatCounter end={30} suffix="+" label="Happy Clients" />
            <StatCounter end={100} suffix="%" label="Client Satisfaction" />
          </div>
        </Reveal>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-primary">Selected work</p>
                <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">Ideas Made Visible</h2>
                <p className="mt-4 max-w-2xl text-muted-foreground">A closer look at the websites, commerce experiences, and intelligent systems we create.</p>
              </div>
              <Link to="/portfolio" className="btn-ghost shrink-0">View Full Portfolio <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.06}>
                <Link to="/portfolio" className="group block overflow-hidden rounded-lg border border-border bg-card">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={project.img} alt={`${project.title} project by Daniel Tech`} width={1408} height={1008} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{project.cat}</div>
                    <h3 className="mt-2 font-display text-xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{project.result}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SNAPSHOT */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-[#4F8EF7]">What we do</p>
            <h2 className="mt-2 font-display text-3xl font-bold md:text-5xl">What We Do Best</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="glass card-hover h-full p-6">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-[#4F8EF7]/20 to-[#6C63FF]/20 text-[#4F8EF7]">
                  <s.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PLATFORMS */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Platforms We Work With</h2>
          </div>
          <PlatformMarquee />
        </Reveal>
      </section>

      {/* WHY */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-5xl">
            Why Choose <span className="text-[#4F8EF7]">Daniel Tech</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.1}>
              <div className="glass card-hover h-full p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white shadow-[0_0_30px_rgba(79,142,247,0.5)]">
                  <w.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{w.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS TEASER */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">Loved by Founders</h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            { name: "Sarah Mensah", loc: "Accra, Ghana", quote: "Daniel Tech rebuilt our Odoo workflow and launched our Framer site in three weeks. Sales doubled the next quarter." },
            { name: "Marco Reyes", loc: "Madrid, Spain", quote: "The AI assistant Daniel Tech built now handles 70% of our support tickets. Honestly best money we've spent this year." },
          ].map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="glass card-hover p-8">
                <div className="flex gap-1 text-yellow-300">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}
                </div>
                <p className="mt-4 text-foreground/90">"{t.quote}"</p>
                <div className="mt-5 text-sm">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-muted-foreground">{t.loc}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/testimonials" className="btn-ghost">See All Testimonials <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* FIVERR SECTION */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <div className="glass relative overflow-hidden p-8 md:p-12">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1dbf73]/10 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#1dbf73]/5 blur-3xl" />
            <div className="relative grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#1dbf73]/30 bg-[#1dbf73]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#1dbf73]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1dbf73]" /> Verified Seller
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Star size={14} className="text-yellow-300" fill="currentColor" /> 5.0 average rating
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-bold md:text-5xl">
                  Work With Us Through <span className="text-[#1dbf73]">Fiverr</span>
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                  Every engagement is delivered through Fiverr's marketplace — with clear milestones,
                  protected payments, and a documented track record of on-time delivery. Browse the
                  profile to see available packages, client reviews, and response times before you commit.
                </p>
                <ul className="mt-8 grid gap-x-8 gap-y-3 text-sm md:grid-cols-2">
                  {[
                    "Escrow-protected payments on every order",
                    "Transparent pricing and defined scope",
                    "Verified client reviews on every gig",
                    "Average response time under 1 hour",
                  ].map((b) => (
                    <li key={b} className="flex items-center gap-2.5 text-foreground/85">
                      <CheckCircle2 size={16} className="shrink-0 text-[#1dbf73]" /> {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a href={FIVERR_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#1dbf73] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(29,191,115,0.7)] transition hover:bg-[#19aa66]">
                    View Profile & Reviews <ExternalLink size={16} />
                  </a>
                  <Link to="/contact" className="text-sm font-semibold text-foreground/80 underline-offset-4 hover:text-foreground hover:underline">
                    Or request a custom quote →
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-2xl border border-white/10 bg-[rgba(5,17,39,0.7)] p-7 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#1dbf73] text-2xl font-bold text-white shadow-[0_0_40px_rgba(29,191,115,0.45)]">fi</div>
                  <div className="mt-5 font-display text-lg font-bold">Daniel Tech</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">On Fiverr</div>
                  <div className="mt-6 grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-4">
                    {[
                      ["5.0", "Rating"],
                      ["30+", "Orders"],
                      ["24h", "Reply"],
                    ].map(([v, l]) => (
                      <div key={l} className="px-1">
                        <div className="font-display text-xl font-bold text-[#1dbf73]">{v}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex justify-center gap-1 text-yellow-300">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={15} fill="currentColor" />)}
                  </div>
                  <a href={FIVERR_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1dbf73]/40 px-4 py-2.5 text-sm font-semibold text-[#1dbf73] transition hover:bg-[#1dbf73]/10">
                    Open Fiverr <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24">
        <Reveal>
          <div className="gradient-shift relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[rgba(79,142,247,0.3)] p-12 text-center md:p-20">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_300px_at_50%_50%,rgba(108,99,255,0.25),transparent_70%)]" />
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Ready to Build Something <span className="text-[#4F8EF7] text-glow">Amazing</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Tell us about your project and let's turn it into reality together.
            </p>
            <div className="mt-8 flex justify-center">
              <Link to="/contact" className="btn-primary">Start Your Project <ArrowRight size={16} /></Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
