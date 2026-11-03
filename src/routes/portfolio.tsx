import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Daniel Tech" },
      { name: "description", content: "Real projects, real results. Web, Odoo, AI, and eCommerce work shipped for clients worldwide." },
      { property: "og:title", content: "Portfolio — Daniel Tech" },
      { property: "og:description", content: "Real projects. Real results." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const FILTERS = ["All", "Web Design", "Odoo", "AI", "eCommerce"] as const;
type Filter = (typeof FILTERS)[number];

const PROJECTS: { title: string; cat: Exclude<Filter, "All">; desc: string; tone: string; img: string }[] = [
  { title: "Aurora Studio", cat: "Web Design", desc: "Framer-built brand site for a boutique design studio.", tone: "from-[#4F8EF7] to-[#6C63FF]", img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=900&q=80&auto=format&fit=crop" },
  { title: "Mensah Logistics ERP", cat: "Odoo", desc: "Custom Odoo modules unifying fleet, sales and inventory.", tone: "from-[#22d3ee] to-[#4F8EF7]", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop" },
  { title: "SupportPilot AI", cat: "AI", desc: "AI assistant handling 70% of inbound customer support.", tone: "from-[#6C63FF] to-[#a855f7]", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80&auto=format&fit=crop" },
  { title: "Nova Apparel Store", cat: "eCommerce", desc: "Shopify store + Merchant feed driving 3.2x ROAS.", tone: "from-[#f59e0b] to-[#ef4444]", img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80&auto=format&fit=crop" },
  { title: "Hearth & Hue", cat: "Web Design", desc: "Editorial WordPress site for a home-decor brand.", tone: "from-[#ec4899] to-[#6C63FF]", img: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=900&q=80&auto=format&fit=crop" },
  { title: "Volt Lead Engine", cat: "AI", desc: "Autonomous outbound agent qualifying B2B leads nightly.", tone: "from-[#10b981] to-[#4F8EF7]", img: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=900&q=80&auto=format&fit=crop" },
  { title: "Lumen Analytics", cat: "Web Design", desc: "SaaS dashboard marketing site with motion-rich hero.", tone: "from-[#4F8EF7] to-[#22d3ee]", img: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&q=80&auto=format&fit=crop" },
  { title: "Kente Crafts", cat: "eCommerce", desc: "WooCommerce store + Google Merchant feed for artisan brand.", tone: "from-[#f59e0b] to-[#ec4899]", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=80&auto=format&fit=crop" },
  { title: "Bloom CRM", cat: "Odoo", desc: "Odoo CRM customization with automated lead routing.", tone: "from-[#22d3ee] to-[#6C63FF]", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop" },
];

function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <div>
      <section className="px-6 pt-16 pb-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            <span className="relative inline-block">
              Our Work
              <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4F8EF7] to-transparent shadow-[0_0_16px_#4F8EF7]" />
            </span>
          </h1>
          <p className="mt-6 text-muted-foreground">Real Projects. Real Results.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  filter === f
                    ? "bg-gradient-to-r from-[#4F8EF7] to-[#6C63FF] text-white shadow-[0_0_20px_rgba(79,142,247,0.5)]"
                    : "border border-[rgba(79,142,247,0.3)] text-muted-foreground hover:text-foreground hover:border-[#4F8EF7]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="glass card-hover group relative overflow-hidden">
                <div className={`relative h-52 bg-gradient-to-br ${p.tone} overflow-hidden`}>
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(9,12,27,0.9))]" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {p.cat}
                  </span>
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                    <div className="absolute inset-0 ring-1 ring-inset ring-[#4F8EF7] shadow-[inset_0_0_30px_rgba(79,142,247,0.6)]" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <Link to="/contact" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F8EF7] hover:gap-2.5 transition-all">
                    Start a Project Like This <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Want results like these?</h2>
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="btn-primary">Let's Work Together <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
