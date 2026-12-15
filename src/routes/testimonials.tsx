import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import {
  Engagements,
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
          "Feedback and recent conversations at Daniel Digital Studio.",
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
        title="Real owners. Real conversations."
        copy="Good work starts with listening. Here is a recent example of an owner reaching out for ideas."
        image={IMAGES.cafe}
        imageAlt="Screenshot of the Cupcake and a Smile website"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="What owners said"
            title="A recent conversation"
            copy="Sharndell Carr asked for ideas for Cupcake and a Smile, and we mapped the next steps together."
          />
          <Feedback />
        </div>
      </section>
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead dark eyebrow="Selected work" title="See the work for yourself" copy="Browse recent projects and visit the live sites." />
          <Engagements />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
