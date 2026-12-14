import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, MapPin, Sparkles } from "lucide-react";
import { BOOK_CALL_HREF, CtaBand, EMAIL } from "@/components/SiteChrome";
import {
  Concepts,
  Engagements,
  Faq,
  Feedback,
  IMAGES,
  Platforms,
  Process,
  SectionHead,
  ServicesList,
} from "@/components/Sections";

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: "https://danieldigitalstudio.is-a.dev/" }],
    meta: [
      { title: "Website Redesign for Small Businesses | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Website redesign for small businesses by Daniel Digital Studio: clearer pages, local SEO basics, and an easy way for customers to enquire by email.",
      },
      { property: "og:title", content: "Website Redesign for Small Businesses | Daniel Digital Studio" }, { property: "og:url", content: "https://danieldigitalstudio.is-a.dev/" }, { property: "og:site_name", content: "Daniel Digital Studio" },
      {
        property: "og:description",
        content: "Calm, clear website redesign and local SEO for small businesses, by Daniel Digital Studio. See recent work and book a call by email.", }, { property: "og:image", content: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=75" }, { name: "twitter:title", content: "Website Redesign for Small Businesses | Daniel Digital Studio" }, { name: "twitter:description", content: "Website redesign for small businesses by Daniel Digital Studio: clearer pages, local SEO basics, and an easy way for customers to enquire by email." }, { name: "twitter:image", content: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=75"
      },
    ],
  }),
  component: HomePage,
});

const MARQUEE = [
  "Website redesigns",
  "Local SEO",
  "Google visibility",
  "Website management",
  "Online selling setup",
  "Landing pages",
];

function Hero() {
  return (
    <section className="grain-dark overflow-hidden text-white">
      <div className="wrap grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <span className="chip border border-white/20 bg-white/10 text-white/90">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Daniel Digital Studio, run by Nikolas Daniel
          </span>
          <h1 className="mt-7 text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Calm, clear website redesign for <span className="text-amber-400">small businesses.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            I redesign small business websites so they read clearly, load well on phones, and give visitors one obvious next step. No jargon. No inflated promises.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={BOOK_CALL_HREF} className="btn btn-primary">Book a call</a><a href={`mailto:${EMAIL}`} className="btn btn-outline-light">
              <Mail className="h-4 w-4" /> Email Nikolas
            </a>
            <Link to="/portfolio" className="btn btn-outline-light">
              See recent work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {["Plain English, start to finish", "Honest about what is done", "Built for phones first"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-teal-300" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="img-zoom rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-white/15">
            <img
              src={IMAGES.hero}
              alt="A bright workspace with laptops on a long desk"
              className="h-[340px] w-full object-cover sm:h-[460px]" loading="eager" fetchPriority="high" decoding="async"
            />
          </div>
          <div className="img-zoom absolute -bottom-8 -left-3 hidden w-52 rotate-[-4deg] rounded-3xl shadow-2xl shadow-black/50 ring-4 ring-ink sm:block lg:-left-10">
            <img src={IMAGES.heroSmall} alt="A customer paying at a small business counter" className="h-36 w-full object-cover" />
          </div>
          <div className="absolute -top-5 right-4 rounded-2xl bg-white px-5 py-4 text-foreground shadow-xl sm:right-8">
            <p className="display text-sm font-bold">Recent conversations</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" /> Houston and Colorado
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5" aria-hidden="true">
        <div className="marquee">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="display flex items-center gap-10 whitespace-nowrap text-lg font-bold text-white/45">
              {m} <span className="text-amber-500">*</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  const values = [
    { title: "Plain English", copy: "You will always know what I am doing and why. If something sounds like jargon, I have not explained it well enough." },
    { title: "Honest labels", copy: "Ideas shared are labelled as ideas. Concepts are labelled as concepts. I do not dress either up as results." },
    { title: "Phones first", copy: "Most of your visitors are on a phone, often in a hurry. Every page has to work for them first." },
  ];
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="wrap grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="img-zoom rounded-[2rem]">
            <img src={IMAGES.about} alt="People working together around a table" loading="lazy" decoding="async" className="h-[380px] w-full object-cover sm:h-[480px]" />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-ink px-6 py-5 text-white shadow-xl">
            <p className="display text-lg font-bold">Nikolas Daniel</p>
            <p className="text-sm text-white/65">Founder, Daniel Digital Studio</p>
          </div>
        </div>
        <div>
          <SectionHead
            eyebrow="About the studio"
            title="One person. Straight answers. Careful work."
            copy="I am Nikolas. When you email Daniel Digital Studio, you are writing to me, not a support queue. I look at your site the way a customer would, then fix the parts that are quietly costing you enquiries."
          />
          <div className="mt-10 space-y-6">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-primary">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{v.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{v.copy}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn btn-dark mt-10">
            More about Nikolas <ArrowRight className="h-4 w-4" />
          </Link>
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
            <SectionHead
              eyebrow="Services"
              title="What I can help with"
              copy="Four core services cover most of what small businesses ask me for. Start with one. Add more only if it earns its place."
            />
            <Link to="/services" className="btn btn-outline">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ServicesList limit={4} />
        </div>
      </section>
      <AboutPreview />
      <Platforms />
      <section className="grain-dark py-20 text-white sm:py-24">
        <div className="wrap">
          <SectionHead
            dark
            eyebrow="Selected work"
            title="Recent work and conversations"
            copy="These are real businesses I have worked with or advised. Each card says exactly what happened, and what has not happened yet."
          />
          <Engagements />
          <div className="mt-12 text-center">
            <Link to="/portfolio" className="btn btn-outline-light">
              Open the portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Design directions"
            title="Concept pages, clearly labelled"
            copy="These show the kind of layout and feel I can build for different trades. They are illustrative concepts, not client projects."
          />
          <Concepts />
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="How it works"
            title="A calm, simple process"
            copy="No big reveal at the end. You see the direction early, and you stay in the loop while I build."
          />
          <Process />
        </div>
      </section>
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap">
          <SectionHead
            eyebrow="Feedback"
            title="What owners have said so far"
            copy="I will not invent testimonials. Here is the real feedback and response from recent conversations, summarised honestly."
          />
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
