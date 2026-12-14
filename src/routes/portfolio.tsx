import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import {
  Concepts,
  Engagements,
  Feedback,
  IMAGES,
  PageHero,
  Process,
  SectionHead,
} from "@/components/Sections";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Recent work and conversations at Daniel Digital Studio, labelled honestly. Redesign directions, ideas shared, and illustrative concept pages.",
      },
      { property: "og:title", content: "Portfolio | Daniel Digital Studio" },
      {
        property: "og:description",
        content: "Real businesses, honest labels. See recent work and conversations with Nikolas Daniel.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Recent work, labelled honestly."
        copy="No inflated case studies here. Each card says what I actually did, what the owner said, and what is still to come. Concepts are labelled as concepts."
        image={IMAGES.shop}
        imageAlt="Clothing rails inside a bright fashion store"
      />
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead
            dark
            eyebrow="Selected engagements"
            title="Recent work and conversations"
            copy="Three real businesses, in three cities. One redesign direction under review, and two sets of ideas shared at the owners' request or in conversation."
          />
          <Engagements />
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Design directions"
            title="Concept pages for local businesses"
            copy="These are illustrative directions that show how I think about layout, photos and clear next steps. They are not presented as client work."
          />
          <Concepts />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Feedback"
            title="The response so far"
            copy="Summarised from real conversations. I would rather show you this than invent a wall of five star quotes."
          />
          <Feedback />
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead center eyebrow="How it works" title="From first email to live site" />
          <Process />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
