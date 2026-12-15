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
        title="Help that moves your business forward."
        copy="Choose a package, see exactly what is included, and book a call to talk it through. No pressure, no jargon."
        image={IMAGES.desk}
        imageAlt="Screenshot of the Tong and Evan wedding website"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="What I do"
            title="Three clear packages"
            copy="Every job starts with a look at what you have now. Then I recommend the smallest package that will make a real difference."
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
