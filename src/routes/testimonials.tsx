import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import {
  Concepts,
  Feedback,
  IMAGES,
  PageHero,
  SectionHead,
} from "@/components/Sections";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Feedback | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Honest feedback summaries from recent work and conversations at Daniel Digital Studio. No invented testimonials.",
      },
    ],
  }),
  component: FeedbackPage,
});

function FeedbackPage() {
  return (
    <>
      <PageHero
        eyebrow="Feedback"
        title="Real responses. No invented quotes."
        copy="A lot of portfolio sites invent a wall of praise. I would rather show you the actual response from recent conversations, and label it for what it is."
        image={IMAGES.cafe}
        imageAlt="The front of a small cafe with outdoor seating"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="What owners said"
            title="Feedback so far"
            copy="These are summaries of real conversations, not polished testimonials. When a project is complete and an owner is happy to be quoted, their words will appear here with permission."
          />
          <Feedback />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Design standard"
            title="Judge the work, not a quote wall"
            copy="Until verified reviews are published, these illustrative concept directions show the standard I build to."
          />
          <Concepts />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
