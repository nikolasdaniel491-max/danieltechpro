import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/SiteChrome";
import {
  Engagements,
  IMAGES,
  PageHero,
  Platforms,
  Process,
  SectionHead,
} from "@/components/Sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nikolas Daniel | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Meet Nikolas Daniel, who runs Daniel Digital Studio. Website redesigns, local SEO and website management for small businesses.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    title: "I look at it like a customer",
    copy: "Before I touch a page, I try to use it the way a busy visitor would. If I get stuck, your customers probably do too.",
  },
  {
    title: "I say what is true",
    copy: "Ideas are labelled as ideas. Concepts are labelled as concepts. You will never find invented clients or results on this site.",
  },
  {
    title: "I keep it manageable",
    copy: "A good small business site does not need fifty pages. It needs the right pages, kept up to date.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Hi, I am Nikolas Daniel."
        copy="I run Daniel Digital Studio. I help small businesses fix websites that are hard to use, hard to find on Google, or simply out of date."
        image={IMAGES.about}
        imageAlt="People working together around a table"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="How I work"
              title="Straight answers, careful pages."
              copy="When you email the studio, you are writing to me. I will look at your site, tell you what I would change first, and quote clearly before any work starts."
            />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Recent conversations have taken me from a fashion store in New York to a food hub in Lagos and a cupcake business in Houston. Different trades, same problem. Good businesses that are harder to choose online than they should be.
            </p>
          </div>
          <div className="space-y-5">
            {VALUES.map((v) => (
              <article key={v.title} className="lift rounded-[1.75rem] bg-white p-7 ring-1 ring-border">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/20 text-primary">
                    <Check className="h-5 w-5" />
                  </span>
                  {v.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{v.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Platforms />
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead dark eyebrow="Recent work" title="Who I have been talking with" />
          <Engagements />
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead center eyebrow="Process" title="Working with me is simple" />
          <Process />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
