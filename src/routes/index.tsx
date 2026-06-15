import { createFileRoute, Link } from "@tanstack/react-router";
import { TypeAnimation } from "react-type-animation";
import { ArrowRight, Globe, Cog, Bot, ShoppingCart, Zap, Target, Shield, Star, ExternalLink, CheckCircle2 } from "lucide-react";
import ParticleField from "@/components/ParticleField";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import PlatformMarquee from "@/components/PlatformMarquee";

const FIVERR_URL = "https://www.fiverr.com/sellers/danielgabriel0";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Danny Solutions — Web Design, Odoo & AI Automation" },
      { name: "description", content: "We build digital experiences that drive real growth. Web design, Odoo development, and AI automation under one roof." },
      { property: "og:title", content: "Danny Solutions — Web Design, Odoo & AI Automation" },
      { property: "og:description", content: "We build digital experiences that drive real growth." },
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

function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <ParticleField />
          <div className="absolute inset-0 bg-[radial-gradient(800px_400px_at_50%_10%,rgba(108,99,255,0.18),transparent_60%)]" />
        </div>
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-32 text-center md:pt-32 md:pb-40">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(79,142,247,0.4)] bg-[rgba(79,142,247,0.08)] px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#4F8EF7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4F8EF7] blink-dot" /> Now booking Q3 projects
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
              We Build Digital Experiences
              <br />
              That Drive <span className="bg-gradient-to-r from-[#4F8EF7] to-[#6C63FF] bg-clip-text text-transparent text-glow">Real Growth</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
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
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/portfolio" className="btn-primary">View Our Work <ArrowRight size={16} /></Link>
              <a href={FIVERR_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                Let's Talk on Fiverr <ExternalLink size={16} />
              </a>
            </div>
          </Reveal>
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
            Why Choose <span className="text-[#4F8EF7]">Danny Solutions</span>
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
            { name: "Sarah Mensah", loc: "Accra, Ghana", quote: "Danny rebuilt our Odoo workflow and launched our Framer site in three weeks. Sales doubled the next quarter." },
            { name: "Marco Reyes", loc: "Madrid, Spain", quote: "The AI assistant Danny built now handles 70% of our support tickets. Honestly best money we've spent this year." },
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
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1dbf73]/20 blur-3xl" />
            <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#1dbf73]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1dbf73]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1dbf73] blink-dot" /> Top-Rated Seller
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold md:text-5xl">
                  Hire Us on <span className="text-[#1dbf73]">Fiverr</span>
                </h2>
                <p className="mt-4 max-w-xl text-muted-foreground">
                  Prefer the safety of the Fiverr marketplace? Browse our gigs, read real reviews,
                  and order securely with buyer protection — same team, same quality.
                </p>
                <ul className="mt-6 grid gap-2 text-sm md:grid-cols-2">
                  {["Buyer-protected payments", "5★ verified reviews", "Fast 24h response", "30+ delivered orders"].map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-[#1dbf73]" /> {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={FIVERR_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1dbf73] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(29,191,115,0.45)] transition hover:scale-[1.03]">
                    Visit Our Fiverr Profile <ExternalLink size={16} />
                  </a>
                  <Link to="/portfolio" className="btn-ghost">View Our Work <ArrowRight size={16} /></Link>
                </div>
              </div>
              <div className="relative">
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl bg-[#1dbf73] text-3xl font-bold text-white shadow-[0_0_40px_rgba(29,191,115,0.5)]">fi</div>
                  <div className="mt-4 font-display text-xl font-bold">danielgabriel0</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Fiverr Seller</div>
                  <div className="mt-4 flex justify-center gap-1 text-yellow-300">
                    {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={16} fill="currentColor" />)}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">5.0 · Trusted worldwide</p>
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
