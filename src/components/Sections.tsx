import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Hammer,
  MapPin,
  MessageSquare,
  Plus,
  Rocket,
  Search,
} from "lucide-react";
import { EMAIL } from "./Visuals"; import { BOOK_CALL_HREF } from "./SiteChrome";

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMAGES = {
  hero: img("photo-1497366216548-37526070297c", 1400),
  heroSmall: img("photo-1556740738-b6a63e27c4df", 800),
  about: img("photo-1522071820081-009f0129c71c", 1200),
  desk: img("photo-1499951360447-b19be8fe80f5", 1200),
  shop: img("photo-1441986300917-64674bd600d8", 1200),
  food: img("photo-1542838132-92c53300491e", 1200),
  cupcake: img("photo-1486427944299-d1955d23e34d", 1200),
  salon: img("photo-1560066984-138dadb4c035", 1000),
  restaurant: img("photo-1517248135467-4c7edcad34c4", 1000),
  bakery: img("photo-1509440159596-0249088772ff", 1000),
  clinic: img("photo-1622253692010-333f2da6031d", 1000),
  trades: img("photo-1504307651254-35680f356dfd", 1000),
  cafe: img("photo-1554118811-1e0d58224f24", 1000),
};

export function SectionHead({
  eyebrow,
  title,
  copy,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl ${dark ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {copy ? (
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>{copy}</p>
      ) : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <section className="grain-dark text-white">
      <div className="wrap grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{copy}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={BOOK_CALL_HREF} className="btn btn-primary">Book a call</a><a href={`mailto:${EMAIL}`} className="btn btn-outline-light">
              Email Nikolas <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/portfolio" className="btn btn-outline-light">
              See recent work
            </Link>
          </div>
        </div>
        <div className="img-zoom rounded-[2rem] shadow-2xl shadow-black/40">
          <img src={image} alt={imageAlt} className="h-[320px] w-full object-cover sm:h-[420px]" />
        </div>
      </div>
    </section>
  );
}

export const SERVICES = [
  {
    n: "01",
    title: "Website redesigns",
    copy: "Your site is live, but it feels dated. Or it is hard to use on a phone. I rebuild the pages that matter so people can find what they need and get in touch without hunting.",
    points: ["A clearer homepage", "Pages that work well on phones", "Buttons people can actually spot"],
  },
  {
    n: "02",
    title: "New small business websites",
    copy: "Starting from scratch is fine. We keep it simple. A few strong pages, honest words, good photos, and one clear next step for every visitor.",
    points: ["Home, services and contact pages", "Copy written in plain English", "Set up so you can update it later"],
  },
  {
    n: "03",
    title: "Local SEO and Google visibility",
    copy: "Most customers search before they call. I tidy up the basics so Google understands what you do, where you are, and who you serve.",
    points: ["Google Business Profile help", "Service and location pages", "Titles and descriptions that make sense"],
  },
  {
    n: "04",
    title: "Website management",
    copy: "Websites need looking after. I can handle the small jobs that pile up, so your site stays current and you can get on with running the business.",
    points: ["Text and photo updates", "New offers and seasonal pages", "Checks for broken links and forms"],
  },
  {
    n: "05",
    title: "Online selling setup",
    copy: "Want people to buy or book from your site? I can help you plan the pages and connect the checkout or enquiry step in a way that feels easy.",
    points: ["Product and package pages", "A simple checkout path", "Order details that arrive clearly"],
  },
  {
    n: "06",
    title: "Landing and enquiry pages",
    copy: "Sometimes you do not need a whole new site. One focused page for a service, an event, or a catering enquiry can do the job well.",
    points: ["One offer, explained clearly", "A short enquiry form", "Ready to share anywhere"],
  },
];

export function ServicesList({ limit }: { limit?: number }) {
  const items = limit ? SERVICES.slice(0, limit) : SERVICES;
  return (
    <div className="mt-14 divide-y divide-border border-y border-border">
      {items.map((s) => (
        <article key={s.n} className="group grid gap-5 py-9 transition-colors hover:bg-white/60 sm:px-4 lg:grid-cols-[90px_1fr_1.1fr] lg:gap-10">
          <p className="display text-2xl font-bold text-primary/50 transition-colors group-hover:text-primary">{s.n}</p>
          <h3 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl">{s.title}</h3>
          <div>
            <p className="leading-relaxed text-muted-foreground">{s.copy}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.points.map((p) => (
                <li key={p} className="chip bg-surface-2 text-foreground/80">
                  <Check className="h-3.5 w-3.5 text-accent" /> {p}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}

export const ENGAGEMENTS: Array<Record<string, string>> = [
  {
    name: "EbonyKc Food Hub",
    place: "Lagos",
    kind: "Sales ideas shared",
    image: IMAGES.food,
    alt: "Fresh food and groceries laid out on shelves",
    copy: "I shared ideas to help the business sell more clearly online. We covered a stronger package page, a simpler order format, and ways to show up better on Google.",
    status: "Ideas shared. I am not claiming they were implemented or that they produced results.",
  },
  {
    name: "Laughs n Crafts", place: "Colorado", kind: "Website work", link: "https://laughsncrafts.com", image: img("photo-1452860606245-08befc0ff44b", 1200), alt: "Colourful craft materials on a table", copy: "Art and craft classes hosted with small local businesses across Colorado. The site lists upcoming classes, private classes and products to shop.", status: "Selected website work. Visit the live site to see it." },   { name: "Tong + Evan", place: "Wedding website", kind: "Website work", link: "https://www.evandavidlin.com/", image: img("photo-1519741497674-611481863552", 1200), alt: "A couple holding hands on their wedding day", copy: "A wedding website for Tong and Evan, with their story, travel and accommodation details, activities, registry and guest questions in one place.", status: "Selected website work. Visit the live site to see it." },   { name: "Empower Family Therapy", place: "Oak Park and Chicago", kind: "Website work", link: "https://empowerfamilytherapy.com/", image: img("photo-1511895426328-dc8714191300", 1200), alt: "A family spending time together at home", copy: "A therapy practice for couples, kids, teens and families, with in person sessions in Oak Park and Chicago and virtual sessions further afield.", status: "Selected website work. Visit the live site to see it." },   { name: "Evolve Healing Institute", place: "Sunshine Coast, Australia", kind: "Website work", link: "https://www.evolvehealing.net/", image: img("photo-1544161515-4ab6ce6db874", 1200), alt: "A calm spa setting with stones and towels", copy: "Online crystal and energy healing courses, including certified practitioner training, plus a shop for crystals and course materials.", status: "Selected website work. Visit the live site to see it." },   { name: "Cupcake and a Smile",
    place: "Houston",
    kind: "Ideas requested by the owner",
    image: IMAGES.cupcake,
    alt: "Cupcakes with swirled frosting on a tray",
    copy: "Owner Sharndell Carr asked for ideas. I shared thoughts on a catering page, a direct enquiry path, and better visibility on Google for local searches.",
    status: "Ideas shared. I am not claiming they were implemented or that they produced results.",
  },
];

export function Engagements({ dark = true }: { dark?: boolean }) {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {ENGAGEMENTS.map((e) => (
        <article
          key={e.name}
          className={`lift overflow-hidden rounded-[1.75rem] ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white shadow-sm ring-1 ring-border"}`}
        >
          <div className="img-zoom relative">
            <img src={e.image} alt={e.alt} loading="lazy" decoding="async" className="h-64 w-full object-cover" />
            <span className="chip absolute left-4 top-4 bg-ink/85 text-white backdrop-blur">
              <MapPin className="h-3.5 w-3.5 text-amber-400" /> {e.place}
            </span>
          </div>
          <div className="p-7">
            <p className={`text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-amber-400" : "text-primary"}`}>{e.kind}</p>
            <h3 className={`mt-3 text-2xl font-bold ${dark ? "text-white" : "text-foreground"}`}>{e.name}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>{e.copy}</p>
            <p className={`mt-5 border-t pt-4 text-sm leading-relaxed ${dark ? "border-white/10 text-white/55" : "border-border text-muted-foreground"}`}>
              {e.status}{e.link ? (<a href={e.link} target="_blank" rel="noreferrer" aria-label={`Visit the ${e.name} website`} className="mt-3 flex items-center gap-1.5 font-semibold text-amber-400 hover:text-amber-300">Visit site <ArrowUpRight className="h-4 w-4" /></a>) : null}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

const CONCEPTS = [
  { title: "Salon booking page", note: "Services, prices on request, and a booking button that stays in reach.", image: IMAGES.salon, alt: "A calm salon interior with styling chairs" },
  { title: "Restaurant homepage", note: "Menu highlights up front, with reservations one tap away.", image: IMAGES.restaurant, alt: "Tables set inside a warm restaurant" },
  { title: "Bakery order page", note: "Photos first, clear sizes, and a short order enquiry form.", image: IMAGES.bakery, alt: "Fresh bread on a bakery counter" },
  { title: "Clinic services page", note: "Calm layout, plain words, and trust built before the first visit.", image: IMAGES.clinic, alt: "A doctor smiling in a bright clinic" },
  { title: "Trades enquiry page", note: "What you fix, where you work, and how to reach you. Nothing extra.", image: IMAGES.trades, alt: "Construction work in progress on a building site" },
  { title: "Cafe story page", note: "A warm welcome, opening hours, and directions that are easy to find.", image: IMAGES.cafe, alt: "The front of a small cafe with outdoor seating" },
];

export function Concepts() {
  return (
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {CONCEPTS.map((c) => (
        <article key={c.title} className="lift group overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-border">
          <div className="img-zoom relative">
            <img src={c.image} alt={c.alt} loading="lazy" decoding="async" className="h-52 w-full object-cover" />
            <span className="chip absolute left-4 top-4 bg-white/90 text-foreground">Illustrative concept</span>
          </div>
          <div className="p-6">
            <h3 className="flex items-center justify-between text-xl font-bold text-foreground">
              {c.title}
              <ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{c.note}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

const STEPS = [
  { icon: MessageSquare, title: "We talk it through", copy: "You tell me what is not working. I ask a few questions. No jargon, and no pressure to decide on the spot." },
  { icon: Compass, title: "You see a direction", copy: "I show you how the new pages could look and read. You can react to something real instead of guessing." },
  { icon: Hammer, title: "I build it properly", copy: "Pages, words and photos come together. I check everything on a phone, because that is where most visitors will see it." },
  { icon: Rocket, title: "We put it live", copy: "We launch when you are happy. Then I can stick around for updates, or hand it over with a simple walkthrough." },
];

export function Process() {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.map((s, i) => (
        <article key={s.title} className="lift rounded-[1.75rem] bg-white p-7 ring-1 ring-border">
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-primary">
              <s.icon className="h-6 w-6" />
            </span>
            <span className="display text-sm font-bold text-foreground/30">Step {i + 1}</span>
          </div>
          <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.copy}</p>
        </article>
      ))}
    </div>
  );
}

const FEEDBACK = [
  {
    name: "Laughs n Crafts", place: "Colorado", kind: "Website work", link: "https://laughsncrafts.com", image: img("photo-1452860606245-08befc0ff44b", 1200), alt: "Colourful craft materials on a table", copy: "Art and craft classes hosted with small local businesses across Colorado. The site lists upcoming classes, private classes and products to shop.", status: "Selected website work. Visit the live site to see it." },   { name: "Tong + Evan", place: "Wedding website", kind: "Website work", link: "https://www.evandavidlin.com/", image: img("photo-1519741497674-611481863552", 1200), alt: "A couple holding hands on their wedding day", copy: "A wedding website for Tong and Evan, with their story, travel and accommodation details, activities, registry and guest questions in one place.", status: "Selected website work. Visit the live site to see it." },   { name: "Empower Family Therapy", place: "Oak Park and Chicago", kind: "Website work", link: "https://empowerfamilytherapy.com/", image: img("photo-1511895426328-dc8714191300", 1200), alt: "A family spending time together at home", copy: "A therapy practice for couples, kids, teens and families, with in person sessions in Oak Park and Chicago and virtual sessions further afield.", status: "Selected website work. Visit the live site to see it." },   { name: "Evolve Healing Institute", place: "Sunshine Coast, Australia", kind: "Website work", link: "https://www.evolvehealing.net/", image: img("photo-1544161515-4ab6ce6db874", 1200), alt: "A calm spa setting with stones and towels", copy: "Online crystal and energy healing courses, including certified practitioner training, plus a shop for crystals and course materials.", status: "Selected website work. Visit the live site to see it." },   { name: "Cupcake and a Smile",
    place: "Houston",
    copy: "Owner Sharndell Carr reached out and asked for ideas. That request led to suggestions for a catering page, direct enquiries, and Google visibility.",
    note: "A conversation, not a testimonial.",
  },
  {
    name: "EbonyKc Food Hub",
    place: "Lagos",
    copy: "We talked through practical sales ideas for the package page, the order format, and showing up on Google. The ideas are with the business to consider.",
    note: "No results are being claimed here.",
  },
];

export function Feedback() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {FEEDBACK.slice(-2).map((f) => (
        <figure key={f.name} className="lift flex flex-col rounded-[1.75rem] bg-white p-7 ring-1 ring-border">
          <span className="display text-5xl leading-none text-amber-500">&ldquo;</span>
          <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-foreground/85">{f.copy}</blockquote>
          <figcaption className="mt-6 border-t border-border pt-5">
            <p className="font-bold text-foreground">{f.name}</p>
            <p className="text-sm text-muted-foreground">{f.place}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">{f.note}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const FAQS = [
  {
    q: "Do I need a whole new website, or can you fix the one I have?",
    a: "Often we can fix what you have. If the structure is sound, a redesign of the key pages may be enough. If it is fighting you at every step, starting fresh can be simpler. I will tell you honestly which way I would go.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Not much. A link to your current site if you have one, a few lines about your business, and any photos you like. If you do not have photos, we will find good ones together.",
  },
  {
    q: "Which platforms do you work with?",
    a: "I can work with common small business platforms and tools, including WordPress, Shopify, Wix, Squarespace, Webflow and Framer. If you are not sure what yours runs on, send me the link and I will check.",
  },
  {
    q: "How much will it cost?",
    a: "It depends on the size of the job, so I do not publish a one-size price. Email me what you have in mind and I will reply with a clear quote before any work starts. No surprises later.",
  },
  {
    q: "Can you help after the site goes live?",
    a: "Yes. I offer ongoing website management for updates, new pages and small fixes. Or I can show you how to make simple changes yourself. Your call.",
  },
  {
    q: "How do we start?",
    a: "Send an email. Tell me about your business and what you would like your website to do better. I will reply personally and we can take it from there.",
  },
];

export function Faq({ limit }: { limit?: number }) {
  const items = limit ? FAQS.slice(0, limit) : FAQS;
  return (
    <div className="mt-12 divide-y divide-border rounded-[1.75rem] bg-white px-6 ring-1 ring-border sm:px-8">
      {items.map((f) => (
        <details key={f.q} className="faq group py-6">
          <summary className="flex items-center justify-between gap-6 text-lg font-bold text-foreground">
            {f.q}
            <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-primary">
              <Plus className="h-5 w-5" />
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

const PLATFORMS = ["WordPress", "Shopify", "Wix", "Squarespace", "Webflow", "Framer", "Google Business Profile"];

export function Platforms() {
  return (
    <section className="border-y border-border bg-surface-2/60 py-10">
      <div className="wrap">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
          <Search className="h-4 w-4 text-primary" /> Platforms and tools I can work in
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
          {PLATFORMS.map((p) => (
            <li key={p} className="display text-xl font-bold text-foreground/45 transition-colors hover:text-foreground sm:text-2xl">
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
