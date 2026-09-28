import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import Reveal from "@/components/Reveal";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — Daniel Tech" },
      { name: "description", content: "What founders and operators say about working with Daniel Tech on Odoo, web, and AI projects." },
      { property: "og:title", content: "Testimonials — Daniel Tech" },
      { property: "og:description", content: "Trusted by businesses worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Testimonials,
});

const T = [
  { name: "Sarah Mensah", role: "Founder, Mensah Logistics", loc: "Accra, Ghana", initials: "SM", quote: "Daniel Tech rebuilt our entire Odoo workflow in three weeks. Our team went from juggling four tools to one clean system — sales doubled the following quarter." },
  { name: "Marco Reyes", role: "COO, Volt Apparel", loc: "Madrid, Spain", initials: "MR", quote: "The AI support assistant Daniel Tech built handles 70% of our tickets autonomously. It's the single best ROI investment we made this year." },
  { name: "Priya Nair", role: "CMO, Hearth & Hue", loc: "Bengaluru, India", initials: "PN", quote: "Our new Framer website is everything we couldn't articulate. Clean, fast, on-brand, and conversions are up 38% in the first month." },
  { name: "Daniel Owusu", role: "CEO, Nova Apparel", loc: "London, UK", initials: "DO", quote: "Daniel Tech set up our Google Merchant Center and optimized the product feed end-to-end. ROAS jumped to 3.2x within six weeks." },
  { name: "Ines Albuquerque", role: "Director, Aurora Studio", loc: "Lisbon, Portugal", initials: "IA", quote: "He gets design. He gets dev. He gets business. Rare combination — and the work absolutely shows it. Highly, highly recommend." },
  { name: "Kenji Watanabe", role: "Operations Lead, Tide Goods", loc: "Osaka, Japan", initials: "KW", quote: "Odoo customization plus an AI-powered lead engine. Clear communication, fast delivery, no surprises. We will be working with Daniel Tech again." },
];

function Testimonials() {
  return (
    <div>
      <section className="px-6 pt-16 pb-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            <span className="relative inline-block">
              What Clients Say
              <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4F8EF7] to-transparent shadow-[0_0_16px_#4F8EF7]" />
            </span>
          </h1>
          <p className="mt-6 text-muted-foreground">Trusted by businesses worldwide.</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {T.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <div className="glass card-hover flex h-full flex-col p-7">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] font-semibold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role} · {t.loc}</div>
                  </div>
                </div>
                <div className="mt-4 flex gap-1 text-yellow-300" style={{ filter: "drop-shadow(0 0 6px rgba(250,204,21,0.6))" }}>
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} size={15} fill="currentColor" />)}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">"{t.quote}"</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Ready to be our next success story?</h2>
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="btn-primary">Start Your Project <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
