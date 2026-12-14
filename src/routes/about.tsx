import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import PlatformMarquee from "@/components/PlatformMarquee";
import { CollageVisual, IMAGES } from "@/components/Visuals";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nikolas Daniel — Daniel Digital Studio" },
      { name: "description", content: "Meet Nikolas Daniel, the website redesign and digital development creator behind Daniel Digital Studio." },
      { property: "og:title", content: "About Nikolas Daniel — Daniel Digital Studio" },
      { property: "og:description", content: "Website redesign and digital development by Nikolas Daniel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const SKILLS = [
  "Odoo Development", "Framer Design", "WordPress", "Webflow",
  "AI Automation", "Google Merchant Center", "Shopify", "Web Design",
  "UI/UX", "eCommerce",
];

const PLATFORMS = ["Shopify", "Wix", "Odoo", "Framer", "WordPress", "Webflow", "Squarespace", "Joomla"];

function About() {
  return (
    <div>
      <section className="px-6 pt-16 pb-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            About <span className="relative inline-block">
              Daniel Digital Studio
              <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#4F8EF7] to-transparent shadow-[0_0_16px_#4F8EF7]" />
            </span>
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-12 md:grid-cols-[300px_1fr] md:gap-16">
        <Reveal>
          <div className="flex flex-col items-center md:items-start">
            <div className="relative">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] opacity-60 blur-xl" />
              <div className="relative grid h-52 w-52 place-items-center rounded-full border-2 border-[#4F8EF7] bg-[#0B1027] font-display text-6xl font-bold text-[#4F8EF7]">
                ND
              </div>
            </div>
            <div className="mt-6 text-center md:text-left">
              <div className="font-display text-2xl font-bold">Nikolas Daniel</div>
              <div className="text-sm text-muted-foreground">Digital Creator & Developer</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              I'm <span className="text-[#4F8EF7] font-medium">Nikolas Daniel</span>, a digital creator focused on
              <span className="text-foreground"> Odoo development</span>, Framer web design,
              <span className="text-[#4F8EF7]"> Google Merchant Center</span>, and
              <span className="text-foreground"> AI automation solutions</span>. I help businesses build modern,
              high-converting digital systems that improve online presence, and accelerate growth.
            </p>
            <p>
              I've worked with clients worldwide, turning ideas into powerful <span className="text-[#4F8EF7]">Odoo business solutions</span>,
              stunning <span className="text-[#4F8EF7]">Framer websites</span>, and smart
              <span className="text-foreground"> AI-powered tools</span>. My approach combines clean design,
              smart automation, and results-driven execution to deliver fast, efficient, and impactful solutions
              that help brands stand out and scale confidently.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="pb-16 pt-2">
            <CollageVisual main={IMAGES.coding} mainAlt="Building a website on a laptop" small={IMAGES.planning} smallAlt="Planning a project with sticky notes" badge="Design · Build · Grow" />
          </div>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">My Toolkit</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {SKILLS.map((s) => (
              <span key={s} className="rounded-full border border-[rgba(79,142,247,0.4)] bg-[rgba(79,142,247,0.08)] px-5 py-2 text-sm font-medium text-foreground shadow-[0_0_18px_-6px_rgba(79,142,247,0.6)] transition hover:bg-[rgba(79,142,247,0.18)] hover:shadow-[0_0_28px_-4px_rgba(79,142,247,0.9)]">
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold md:text-4xl">Platforms I Work With</h2>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p} delay={i * 0.05}>
              <div className="glass card-hover grid h-28 place-items-center">
                <span className="font-display text-lg font-bold text-muted-foreground transition group-hover:text-[#4F8EF7] hover:text-[#4F8EF7]">{p}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 hidden md:block">
          <PlatformMarquee />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Have a project in mind? Let's bring it to life.
          </h2>
          <div className="mt-8 flex justify-center">
            <Link to="/contact" className="btn-primary">Get In Touch <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
