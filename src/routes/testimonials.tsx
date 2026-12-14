import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import Reveal from "@/components/Reveal";
import { EMAIL_HREF, IMAGES, PageBanner, ShowcaseSection } from "@/components/Visuals";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Feedback — Daniel Digital Studio" },
      {
        name: "description",
        content:
          "How Daniel Digital Studio handles client feedback: verified reviews are published as projects are completed and permission is confirmed.",
      },
      { property: "og:title", content: "Client Feedback — Daniel Digital Studio" },
      {
        property: "og:description",
        content: "Verified client feedback, published honestly by Nikolas Daniel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <div>
      <section className="px-6 pb-12 pt-16 text-center">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-300">
            Client feedback
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">
            Feedback, published <span className="text-[#4F8EF7] text-glow">honestly</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            Daniel Digital Studio only publishes reviews from real, completed projects — with the
            client&apos;s permission. Verified feedback will appear here as projects are confirmed,
            rather than filling this page with quotes nobody can check.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={EMAIL_HREF} className="btn-primary">
              <Mail size={16} /> Email Nikolas Daniel
            </a>
          </div>
        </Reveal>
      </section>

      <div className="pb-4">
        <PageBanner
          src={IMAGES.checkout}
          alt="A customer paying at a small-business checkout"
          caption="The goal of every redesign: visitors who become customers."
        />
      </div>

      <ShowcaseSection
        title="Judge the standard, not a quote wall"
        intro="Until verified reviews are published here, these concept directions show the design standard Daniel Digital Studio builds to for salons, restaurants, shops and local services."
      />

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center">
        <Reveal>
          <div className="glass rounded-[2rem] px-7 py-12 sm:px-12">
            <h2 className="font-display text-3xl font-bold">Worked with Daniel Digital Studio?</h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Send your feedback by email and, with your permission, it can be published here with
              your name and business.
            </p>
            <a href={EMAIL_HREF} className="btn-primary mt-7 inline-flex">
              <Mail size={16} /> nikolasdaniel491@gmail.com
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
