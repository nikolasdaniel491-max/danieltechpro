import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import {
  Faq,
  IMAGES,
  PageHero,
  Platforms,
  Process,
  SectionHead,
  ServicesList,
} from "@/components/Sections";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Website redesigns, new small business websites, local SEO, website management and online selling setup by Nikolas Daniel.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Clear help for your website."
        copy="Pick the piece you need. A redesign, better Google visibility, or someone steady to look after the site. We can keep the scope small and sensible."
        image={IMAGES.desk}
        imageAlt="A laptop and notebook on a tidy desk"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="What I do"
            title="Six ways I can help"
            copy="Every job starts with a look at what you have now. Then I tell you what I would change first, and what can wait."
          />
          <ServicesList />
        </div>
      </section>
      <Platforms />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead center eyebrow="How it works" title="Simple from start to finish" />
          <Process />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap max-w-5xl">
          <SectionHead center eyebrow="Questions" title="Before you email" />
          <Faq />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
