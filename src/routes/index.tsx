import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Mail,
  MapPin,
  MessageCircle,
  PenLine,
  RefreshCw,
  Search,
  TrendingUp,
  Wrench,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { HeroVisual, ProcessVisual, SERVICE_IMAGES, ShowcaseSection } from "@/components/Visuals";

const EMAIL_URL =
  "mailto:nikolasdaniel491@gmail.com?subject=Free%20website%20audit";
const EMAIL = "nikolasdaniel491@gmail.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Daniel Digital Studio — Nikolas Daniel | Website Redesign, Local SEO & Website Management",
      },
      {
        name: "description",
        content:
          "Daniel Digital Studio by Nikolas Daniel. I redesign websites that turn visitors into customers, with lead sales and marketing, local SEO and Google visibility, website management, fixes and content updates. Start with a free audit.",
      },
      {
        property: "og:title",
        content: "Daniel Digital Studio — Nikolas Daniel",
      },
      {
        property: "og:description",
        content:
          "I redesign websites that turn visitors into customers. Now Booking December Projects.",
      },
    ],
  }),
  component: HomePage,
});

const services = [
  {
    icon: TrendingUp,
    title: "Lead sales & marketing",
    body: "Clear offers, strong calls to action and simple enquiry paths, so the people who land on your website know exactly what to do next.",
  },
  {
    icon: MapPin,
    title: "Local SEO & Google visibility",
    body: "Help nearby customers find you on Google with sensible local search basics, clear service pages and accurate business details.",
  },
  {
    icon: Wrench,
    title: "Website management & fixes",
    body: "Ongoing care for your existing website: fixing what is broken, tidying what is confusing and keeping pages working as they should.",
  },
  {
    icon: PenLine,
    title: "Content updates",
    body: "Fresh wording, new sections and updated details that explain what you do, who it is for and why someone should contact you.",
  },
  {
    icon: RefreshCw,
    title: "Redesign only if needed",
    body: "A full redesign is not always the answer. If targeted fixes will do the job, that is what I will recommend first.",
  },
];

const steps = [
  {
    icon: Search,
    title: "Free audit first",
    body: "Send me your website and I will look at it properly: clarity, trust, speed of understanding, contact paths and Google visibility.",
  },
  {
    icon: ClipboardCheck,
    title: "Then specific ideas",
    body: "You get specific, practical ideas for your site — what to fix, what to change and what to leave alone. No free preview or mockup, just honest, useful direction.",
  },
  {
    icon: ArrowRight,
    title: "Then we decide together",
    body: "If the ideas make sense, we agree the work: fixes, content updates, ongoing management, or a redesign only if your site truly needs one.",
  },
];

function HomePage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-20 text-center sm:px-8 sm:pt-28">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Daniel Digital Studio · Nikolas Daniel
          </p>
          <p className="glass mx-auto mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Now Booking December Projects
          </p>
          <h1 className="mx-auto mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            I redesign websites that turn visitors into customers.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I'm Nikolas Daniel of Daniel Digital Studio. I lead with sales and
            marketing, local SEO and Google visibility, website management
            and fixes, and content updates — and I recommend a redesign only
            if your website truly needs one.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={EMAIL_URL}
               
               
              className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
            >
              <MessageCircle className="h-5 w-5" />
              Get a free audit by email
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
            >
              <Mail className="h-5 w-5" />
              {EMAIL}
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Email nikolasdaniel491@gmail.com · Start with a free audit, then
            specific ideas for your website.
          </p>
        </Reveal>
        <div className="mx-auto mt-16 max-w-4xl text-left">
          <HeroVisual />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            How I help
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Marketing first. Redesign only if needed.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.07}>
              <article className="glass card-hover group h-full overflow-hidden rounded-3xl p-7">
                <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/9] overflow-hidden">
                  <img src={SERVICE_IMAGES[index]} alt={service.title} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/70 via-transparent to-transparent" />
                </div>
                <service.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.35}>
            <article className="glass card-hover flex h-full flex-col justify-between rounded-3xl p-7">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Not sure what your site needs?
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  That is exactly what the free audit is for. You will get
                  specific ideas before you commit to anything.
                </p>
              </div>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
              >
                See services <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>
        </div>
      </section>

      <ShowcaseSection />

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            How it works
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            A free audit, then specific ideas.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-muted-foreground">
            No free preview and no free mockup. Instead, you get a proper look
            at your website and clear next steps you can actually use.
          </p>
        </Reveal>
        <div className="mt-12">
          <ProcessVisual />
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07}>
              <article className="glass card-hover h-full rounded-3xl p-7">
                <step.icon className="h-7 w-7 text-primary" />
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="glass rounded-[2rem] px-7 py-12 text-center sm:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Now Booking December Projects
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Want your website to bring you customers?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Message Nikolas Daniel at Daniel Digital Studio for a free audit
              of your website, followed by specific ideas — no obligation and
              no free mockup, just a clear view of what would help.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={EMAIL_URL}
                 
                 
                className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
              >
                <MessageCircle className="h-5 w-5" />
                Email nikolasdaniel491@gmail.com
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold"
              >
                <Mail className="h-5 w-5" />
                {EMAIL}
              </a>
            </div>
            <p className="mt-7 text-sm text-muted-foreground">
              Prefer to look around first?{" "}
              <Link to="/portfolio" className="font-semibold text-primary">
                See the portfolio
              </Link>{" "}
              or{" "}
              <Link to="/about" className="font-semibold text-primary">
                read about Nikolas Daniel
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
