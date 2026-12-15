import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Compass, Hammer, MapPin, MessageSquare, Plus, Rocket, Search } from "lucide-react";
import { EMAIL } from "./Visuals";
import { BOOK_CALL_HREF } from "./SiteChrome";

export const IMAGES = {
  hero: "/work/tongevan.jpg",
  heroSmall: "/work/laughs.jpg",
  about: "/work/laughs.jpg",
  desk: "/work/tongevan.jpg",
  shop: "/work/laughs.jpg",
  cafe: "/work/cupcake.jpg",
};

export function SectionHead({ eyebrow, title, copy, dark = false, center = false }: { eyebrow: string; title: string; copy?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${dark ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl ${dark ? "text-white" : "text-foreground"}`}>{title}</h2>
      {copy ? <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>{copy}</p> : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, copy, image, imageAlt }: { eyebrow: string; title: string; copy: string; image: string; imageAlt: string }) {
  return (
    <section className="grain-dark text-white">
      <div className="wrap grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{copy}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={BOOK_CALL_HREF} className="btn btn-primary">Book a call</a>
            <Link to="/portfolio" className="btn btn-outline-light">See work <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true"><span /><span /><span /></div>
          <img src={image} alt={imageAlt} className="h-[300px] w-full object-cover object-top sm:h-[400px]" loading="eager" decoding="async" />
        </div>
      </div>
    </section>
  );
}

export const PACKAGES = [
  { name: "Redesign", tag: "For sites that feel dated", copy: "A fresh, credible homepage and key pages, built around one clear next step for visitors.", points: ["Homepage and key pages rebuilt", "Mobile-first, fast loading", "Clear calls to action", "Copy tightened in plain English"] },
  { name: "Grow", tag: "Most popular starting point", copy: "Redesign plus the visibility work that helps local customers find you on Google.", points: ["Everything in Redesign", "Local SEO foundations", "Google Business Profile tidy-up", "Service pages that match searches"] },
  { name: "Care", tag: "Ongoing website management", copy: "Steady updates and fixes each month, so your site stays current without eating your week.", points: ["Text and photo updates", "New offers and seasonal pages", "Broken link and form checks", "Small fixes handled for you"] },
];

export function ServicesList({ limit }: { limit?: number }) {
  const items = limit ? PACKAGES.slice(0, limit) : PACKAGES;
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-3">
      {items.map((s, i) => (
        <article key={s.name} className={`lift flex flex-col rounded-[1.75rem] p-8 ${i === 1 ? "grain-dark text-white shadow-2xl" : "bg-white ring-1 ring-border"}`}>
          <p className={`text-xs font-bold uppercase tracking-[0.16em] ${i === 1 ? "text-teal-300" : "text-primary"}`}>{s.tag}</p>
          <h3 className="mt-3 text-3xl font-bold">{s.name}</h3>
          <p className={`mt-3 leading-relaxed ${i === 1 ? "text-white/75" : "text-muted-foreground"}`}>{s.copy}</p>
          <ul className="mt-6 flex-1 space-y-3">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" /><span>{p}</span></li>
            ))}
          </ul>
          <a href={BOOK_CALL_HREF} className={`btn mt-8 ${i === 1 ? "btn-primary" : "btn-dark"}`}>Book a call</a>
        </article>
      ))}
    </div>
  );
}

export const ENGAGEMENTS = [
  { name: "Cupcake and a Smile", place: "Houston", kind: "Ideas shared", link: "https://cupcakeandasmile.com", image: "/work/cupcake.jpg", alt: "Screenshot of the Cupcake and a Smile website", copy: "Owner Sharndell Carr asked for ideas. I mapped a corporate catering page, a direct enquiry path, and stronger Google visibility for local searches." },
  { name: "Laughs n Crafts", place: "Colorado", kind: "Website work", link: "https://laughsncrafts.com", image: "/work/laughs.jpg", alt: "Screenshot of the Laughs n Crafts website", copy: "Craft classes across Colorado, with class listings, private classes and products in one warm, easy-to-browse site." },
  { name: "Tong + Evan", place: "Wedding website", kind: "Website work", link: "https://www.evandavidlin.com/", image: "/work/tongevan.jpg", alt: "Screenshot of the Tong and Evan wedding website", copy: "Their story, travel details, activities, registry and guest questions, gathered into one beautiful place for guests." },
  { name: "Empower Family Therapy", place: "Oak Park and Chicago", kind: "Website work", link: "https://empowerfamilytherapy.com/", image: "/work/empower.jpg", alt: "Family imagery from the Empower Family Therapy website", copy: "Therapy for couples, kids, teens and families, with in-person and virtual sessions explained clearly." },
  { name: "Evolve Healing Institute", place: "Sunshine Coast, Australia", kind: "Website work", link: "https://www.evolvehealing.net/", image: "/work/evolve.jpg", alt: "Screenshot of the Evolve Healing Institute website", copy: "Crystal and energy healing courses, practitioner training and a shop, presented with calm confidence." },
];

export function Engagements({ dark = true }: { dark?: boolean }) {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {ENGAGEMENTS.map((e) => (
        <article key={e.name} className={`lift overflow-hidden rounded-[1.75rem] ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white shadow-sm ring-1 ring-border"}`}>
          <div className="img-zoom relative">
            <img src={e.image} alt={e.alt} loading="lazy" decoding="async" className="h-56 w-full object-cover object-top" />
            <span className="chip absolute left-4 top-4 bg-ink/85 text-white backdrop-blur"><MapPin className="h-3.5 w-3.5 text-teal-300" /> {e.place}</span>
          </div>
          <div className="p-7">
            <p className={`text-xs font-bold uppercase tracking-[0.16em] ${dark ? "text-teal-300" : "text-primary"}`}>{e.kind}</p>
            <h3 className={`mt-3 text-2xl font-bold ${dark ? "text-white" : "text-foreground"}`}>{e.name}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}>{e.copy}</p>
            <a href={e.link} target="_blank" rel="noreferrer" aria-label={`Visit the ${e.name} website`} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal-400 hover:text-teal-300">Visit site <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </article>
      ))}
      <article className="lift flex flex-col justify-center rounded-[1.75rem] bg-teal-600 p-8 text-white">
        <h3 className="text-3xl font-bold leading-tight">Your business could be next.</h3>
        <p className="mt-3 leading-relaxed text-white/85">Tell me what your website should do better, and I will reply with honest next steps.</p>
        <a href={BOOK_CALL_HREF} className="btn mt-7 bg-white font-semibold text-ink hover:bg-teal-50">Book a call</a>
      </article>
    </div>
  );
}

const STEPS = [
  { icon: MessageSquare, title: "We talk", copy: "You tell me what is not working. I ask a few questions and look at your site like a customer." },
  { icon: Compass, title: "You see a direction", copy: "I show you how the new pages could look and read, early enough to shape it together." },
  { icon: Hammer, title: "I build it", copy: "Pages, words and photos come together, checked carefully on phones first." },
  { icon: Rocket, title: "We go live", copy: "We launch when you are happy. Then I can keep it updated, or hand it over with a walkthrough." },
];

export function Process() {
  return (
    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {STEPS.map((s, i) => (
        <article key={s.title} className="lift rounded-[1.75rem] bg-white p-7 ring-1 ring-border">
          <div className="flex items-center justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-2 text-primary"><s.icon className="h-6 w-6" /></span>
            <span className="display text-sm font-bold text-foreground/30">0{i + 1}</span>
          </div>
          <h3 className="mt-6 text-xl font-bold text-foreground">{s.title}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{s.copy}</p>
        </article>
      ))}
    </div>
  );
}

export function Feedback() {
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-2">
      <figure className="lift rounded-[1.75rem] bg-white p-8 ring-1 ring-border">
        <span className="display text-5xl leading-none text-teal-500">&ldquo;</span>
        <blockquote className="mt-2 text-xl leading-relaxed text-foreground/90">Owner Sharndell Carr reached out and asked for ideas for Cupcake and a Smile. We mapped a catering page, direct enquiries, and better visibility on Google.</blockquote>
        <figcaption className="mt-6 border-t border-border pt-5"><p className="font-bold text-foreground">Cupcake and a Smile</p><p className="text-sm text-muted-foreground">Houston</p></figcaption>
      </figure>
      <div className="lift flex flex-col justify-center rounded-[1.75rem] grain-dark p-8 text-white">
        <h3 className="text-3xl font-bold leading-tight">Start with a conversation, not a sales pitch.</h3>
        <p className="mt-3 leading-relaxed text-white/75">Send me your website and what you want it to do better. I will reply personally with what I would fix first.</p>
        <a href={`mailto:${EMAIL}`} className="btn btn-primary mt-7 self-start">Email Nikolas</a>
      </div>
    </div>
  );
}

const FAQS = [
  { q: "Do I need a whole new website, or can you fix the one I have?", a: "Often a focused redesign of the key pages is enough. If the structure is fighting you, starting fresh can be simpler. I will tell you which way I would go, and why." },
  { q: "What do you need from me to get started?", a: "A link to your current site if you have one, a few lines about your business, and any photos you like. I will guide the rest." },
  { q: "Which platforms do you work with?", a: "WordPress, Shopify, Wix, Squarespace, Webflow and Framer, plus Google Business Profile. Not sure what yours runs on? Send me the link and I will check." },
  { q: "How much will it cost?", a: "It depends on the size of the job. Email me what you have in mind and I will reply with a clear quote before any work starts." },
  { q: "Can you help after the site goes live?", a: "Yes. The Care package covers updates, new pages and small fixes each month, or I can show you how to make simple changes yourself." },
  { q: "How do we start?", a: "Book a call by email, or write to me directly. Tell me about your business and what your website should do better." },
];

export function Faq({ limit }: { limit?: number }) {
  const items = limit ? FAQS.slice(0, limit) : FAQS;
  return (
    <div className="mt-12 divide-y divide-border rounded-[1.75rem] bg-white px-6 ring-1 ring-border sm:px-8">
      {items.map((f) => (
        <details key={f.q} className="faq group py-6">
          <summary className="flex items-center justify-between gap-6 text-lg font-bold text-foreground">{f.q}<span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-2 text-primary"><Plus className="h-5 w-5" /></span></summary>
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
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground"><Search className="h-4 w-4 text-primary" /> Platforms I work in</p>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
          {PLATFORMS.map((p) => <li key={p} className="display text-xl font-bold text-foreground/45 transition-colors hover:text-foreground sm:text-2xl">{p}</li>)}
        </ul>
      </div>
    </section>
  );
}
