import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import { IMAGES, PageBanner, ShowcaseSection } from "@/components/Visuals";

const EMAIL_URL = "mailto:nikolasdaniel491@gmail.com";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Website Redesign Case Studies — Daniel Digital Studio" },
      { name: "description", content: "Verified website redesign case studies by Nikolas Daniel, with before-and-after work and measured outcomes." },
      { property: "og:title", content: "Website Redesign Case Studies — Daniel Digital Studio" },
      { property: "og:description", content: "Website redesign work by Nikolas Daniel, shown with real project evidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <div>
      <section className="px-6 pb-12 pt-16 text-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Daniel Digital Studio · Nikolas Daniel</p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-bold md:text-6xl">Website Redesign Case Studies</h1>
          <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
            Real redesigns, shown with the original site, the finished work, and a measured result.
          </p>
        </Reveal>
      </section>

      <div className="pb-14">
        <PageBanner src={IMAGES.restaurant} alt="Warm restaurant interior with set tables" caption="Real redesigns, shown honestly — verified work first, concept directions below." />
      </div>
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <Reveal>
          <article className="border-y border-border py-10 md:py-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Redesign preview shared</p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">House of Jeremiah</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              The first redesign preview has been shared with the client. The before-and-after screenshots, live site, project changes, and measured outcome will be added when confirmed.
            </p>
            <p className="mt-5 text-sm text-muted-foreground">More verified redesign case studies will be added as project evidence is ready.</p>
          </article>
        </Reveal>
      </section>

      <ShowcaseSection title="Concept directions for local businesses" intro="Illustrative design directions for the kinds of businesses Daniel Digital Studio redesigns for. Verified case studies are added above as project evidence is confirmed." />
      <section className="mx-auto max-w-4xl px-6 pb-24 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Want your website to work harder?</h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Get a free redesign audit from Nikolas Daniel.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href={EMAIL_URL}     className="btn-primary"><Mail size={16} /> Email nikolasdaniel491@gmail.com</a>
            <Link to="/contact" className="btn-ghost">Contact Form <ArrowRight size={16} /></Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
