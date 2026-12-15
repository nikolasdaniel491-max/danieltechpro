import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import {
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
          "Recent website work and ideas shared by Daniel Digital Studio for small businesses.",
      },
      { property: "og:title", content: "Portfolio | Daniel Digital Studio" },
      {
        property: "og:description",
        content: "Real businesses, real websites. See recent work by Nikolas Daniel.",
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
        title="Work that makes choosing easy."
        copy="Recent projects and conversations with owners who wanted a clearer, more credible presence online."
        image={IMAGES.shop}
        imageAlt="Screenshot of the Laughs n Crafts website"
      />
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead
            dark
            eyebrow="Selected work"
            title="Recent work"
            copy="Open any project to visit the live site and see the standard for yourself."
          />
          <Engagements />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Feedback"
            title="Starting with a conversation"
            copy="Many projects begin with an owner asking for ideas. Here is how that first step can look."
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
