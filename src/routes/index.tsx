import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { BOOK_CALL_HREF, CtaBand } from "@/components/SiteChrome";
import { Engagements, Faq, Feedback, Platforms, Process, SectionHead, ServicesList } from "@/components/Sections";

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: "https://danieldigitalstudio.is-a.dev/" }],
    meta: [
      { title: "Website Redesign for Small Businesses | Daniel Digital Studio" },
      { name: "description", content: "Website redesign for small businesses by Daniel Digital Studio: clearer pages, local SEO, and one obvious next step that turns visitors into customers." },
      { property: "og:title", content: "Website Redesign for Small Businesses | Daniel Digital Studio" },
      { property: "og:url", content: "https://danieldigitalstudio.is-a.dev/" },
      { property: "og:site_name", content: "Daniel Digital Studio" },
      { property: "og:description", content: "Websites that turn visitors into customers. Redesign, local SEO and website care for small businesses, by Nikolas Daniel." },
      { property: "og:image", content: "https://danieldigitalstudio.is-a.dev/work/tongevan.jpg" },
      { name: "twitter:title", content: "Website Redesign for Small Businesses | Daniel Digital Studio" },
      { name: "twitter:description", content: "Websites that turn visitors into customers. See recent work and book a call by email." },
      { name: "twitter:image", content: "https://danieldigitalstudio.is-a.dev/work/tongevan.jpg" },
    ],
  }),
  component: HomePage,
});

function Hero() {
  return (
    <section className="grain-dark overflow-hidden text-white">
      <div className="wrap grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:py-24">
        <div>
          <p className="eyebrow eyebrow-light">Daniel Digital Studio, by Nikolas Daniel</p>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Website redesign that turns visitors into <span className="text-teal-300">customers.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            I help small businesses look credible online, get found on Google, and make it easy for people to book, order or enquire.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={BOOK_CALL_HREF} className="btn btn-primary">Book a call</a>
            <Link to="/portfolio" className="btn btn-outline-light">See work <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {["You deal with me directly", "Mobile-first design", "Clear quote before work starts"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-teal-300" /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="browser-frame">
            <div className="browser-bar" aria-hidden="true"><span /><span /><span /></div>
            <img src="/work/tongevan.jpg" alt="Screenshot of the Tong and Evan wedding website" className="h-[320px] w-full object-cover object-top sm:h-[440px]" loading="eager" fetchPriority="high" decoding="async" />
          </div>
          <div className="browser-frame absolute -bottom-10 -left-3 hidden w-64 rotate-[-4deg] sm:block lg:-left-10">
            <img src="/work/laughs.jpg" alt="Screenshot of the Laughs n Crafts website" className="h-40 w-full object-cover object-top" loading="lazy" decoding="async" />
          </div>
          <div className="absolute -top-5 right-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-foreground shadow-xl sm:right-8">
            <span className="display flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-sm font-extrabold text-white" aria-hidden="true">ND</span>
            <span><span className="display block text-sm font-bold">Nikolas Daniel</span><span className="block text-xs text-muted-foreground">Founder, Daniel Digital Studio</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  const values = [
    { title: "A real person, start to finish", copy: "When you email the studio, you are writing to me. I look at your site the way a customer would, then fix what is costing you enquiries." },
    { title: "Plain English, clear quotes", copy: "You will always know what I am doing, why it matters, and what it costs before work begins." },
    { title: "Built for busy visitors", copy: "Most people find you on a phone, in a hurry. Every page is designed to help them decide and act quickly." },
  ];
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div className="monogram relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-white shadow-2xl sm:p-10">
          <span className="display text-8xl font-extrabold text-white/10" aria-hidden="true">ND</span>
          <div>
            <p className="eyebrow eyebrow-light">Meet Nikolas</p>
            <p className="display mt-4 text-3xl font-bold leading-tight">Good businesses deserve websites that make choosing them easy.</p>
            <p className="mt-4 leading-relaxed text-white/70">That is the whole job. Clear pages, honest words, and a next step nobody has to hunt for.</p>
          </div>
        </div>
        <div>
          <SectionHead eyebrow="About the studio" title="One person. Straight answers. Careful work." copy="I am Nikolas Daniel, and I run Daniel Digital Studio for small businesses that want a website which finally pulls its weight." />
          <div className="mt-10 space-y-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600/15 text-primary"><Check className="h-4 w-4" /></span>
                <div><h3 className="text-lg font-bold text-foreground">{v.title}</h3><p className="mt-1 leading-relaxed text-muted-foreground">{v.copy}</p></div>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn btn-dark mt-10">More about Nikolas <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Services" title="Pick the help you need" copy="Start small or go all in. Every package is scoped clearly, with deliverables you can see." />
            <Link to="/services" className="btn btn-outline">All services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ServicesList />
        </div>
      </section>
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead dark eyebrow="Selected work" title="Recent work" copy="Real businesses, real websites. Open any project to see it live." />
          <Engagements />
        </div>
      </section>
      <AboutPreview />
      <Platforms />
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead center eyebrow="How it works" title="Simple, from first email to live site" />
          <Process />
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead eyebrow="Feedback" title="Owners who started with a conversation" />
          <Feedback />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap max-w-5xl">
          <SectionHead center eyebrow="Questions" title="Things people ask me" />
          <Faq limit={4} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
