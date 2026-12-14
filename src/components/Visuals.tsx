/* Rich, fast imagery for Daniel Digital Studio.
   Photos: Unsplash CDN (images.unsplash.com), sized per use so pages stay light.
   Concept imagery is illustrative design direction, never presented as client work. */

const u = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMAGES = {
  webDesign: u("photo-1467232004584-a241de8bcf5d", 900),
  dashboard: u("photo-1551288049-bebda4e38f71", 800),
  salon: u("photo-1560066984-138dadb4c035", 800),
  restaurant: u("photo-1517248135467-4c7edcad34c4", 800),
  store: u("photo-1441986300917-64674bd600d8", 800),
  cafe: u("photo-1554118811-1e0d58224f24", 800),
  checkout: u("photo-1556740738-b6a63e27c4df", 800),
  planning: u("photo-1552664730-d307ca884978", 800),
  barber: u("photo-1503951914875-452162b0f3f1", 800),
  coding: u("photo-1498050108023-c5249f4df085", 800),
  mobile: u("photo-1551650975-87deedd944c3", 800),
  wireframe: u("photo-1581291518857-4e27b48ff24e", 800),
};

/* Images matched to the five homepage services, in order:
   Lead sales, Local SEO, Management, Content updates, Redesign. */
export const SERVICE_IMAGES = [
  IMAGES.checkout,
  IMAGES.dashboard,
  IMAGES.coding,
  IMAGES.wireframe,
  IMAGES.webDesign,
];

export const EMAIL_HREF =
  "mailto:nikolasdaniel491@gmail.com?subject=Website%20redesign%20enquiry%20—%20Daniel%20Digital%20Studio";

const frame =
  "overflow-hidden rounded-[1.75rem] ring-1 ring-white/15 shadow-2xl shadow-blue-950/60";

/** Hero mockup collage: a browser-framed website visual with floating cards. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-blue-600/30 via-teal-400/20 to-transparent blur-2xl"
      />
      <div className={`relative ${frame} bg-[#0b1626]`}>
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal-300/80" />
          <span className="ml-3 flex-1 truncate rounded-full bg-white/5 px-3 py-1 text-[11px] tracking-wide text-white/50">
            your-business-website.com
          </span>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[16/10]">
          <img
            src={IMAGES.webDesign}
            alt="A modern small-business website being designed on a laptop"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager" fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/85 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:pl-64">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal-300">
                Website redesign
              </p>
              <p className="mt-1 max-w-[16rem] text-lg font-semibold leading-snug text-white">
                A first impression that earns the enquiry
              </p>
            </div>
            <span className="rounded-full bg-teal-400 px-4 py-2 text-xs font-bold text-[#04211c] shadow-lg shadow-teal-500/30">
              Get in touch
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -top-4 right-3 hidden w-36 rotate-2 sm:block lg:-right-4 lg:w-44">
        <div className={`${frame} relative aspect-[4/5]`}>
          <img
            src={IMAGES.salon}
            alt="Elegant salon interior"
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/80 to-transparent" />
          <p className="absolute bottom-3 left-3 text-xs font-semibold text-white">
            Salons &amp; studios
          </p>
        </div>
      </div>

      <div className="absolute -bottom-5 left-3 hidden w-52 -rotate-1 sm:block lg:-left-6">
        <div className={`${frame} bg-[#0b1626]/95 p-3 backdrop-blur`}>
          <img
            src={IMAGES.dashboard}
            alt="Website performance dashboard"
            className="aspect-[16/9] w-full rounded-xl object-cover"
            loading="lazy"
            decoding="async"
          />
          <p className="mt-2 text-xs font-semibold text-white">Found on Google, built to convert</p>
          <p className="text-[11px] text-white/55">Local SEO + clear calls to action</p>
        </div>
      </div>
    </div>
  );
}

const CONCEPTS = [
  {
    img: IMAGES.salon,
    alt: "Elegant salon interior",
    tag: "Salon concept",
    title: "Bookings without the phone tag",
    body: "Services, prices-on-request and a booking button customers can find in seconds.",
  },
  {
    img: IMAGES.restaurant,
    alt: "Warm restaurant interior with set tables",
    tag: "Restaurant concept",
    title: "Menus that make people hungry",
    body: "Atmosphere up front, menu and reservations one tap away on any phone.",
  },
  {
    img: IMAGES.store,
    alt: "Bright clothing store interior",
    tag: "Retail concept",
    title: "A storefront that sells after hours",
    body: "Products presented like a premium shop window, with enquiries by email.",
  },
  {
    img: IMAGES.barber,
    alt: "Barber at work in a barbershop",
    tag: "Barbershop concept",
    title: "Walk-ins turned into regulars",
    body: "Sharp imagery, opening hours and directions exactly where locals look.",
  },
];

/** Concept-direction cards. Clearly labelled illustrative, not client work. */
export function ShowcaseSection({
  title = "Made for businesses customers choose with their eyes",
  intro = "Salons, restaurants, shops and local services win or lose the click on how they look online. These concept directions show the standard your redesign is built to.",
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-300">
          Design directions
        </p>
        <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
        <p className="mt-4 leading-relaxed text-white/65">{intro}</p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CONCEPTS.map((c) => (
          <article
            key={c.tag}
            className="group relative overflow-hidden rounded-[1.5rem] ring-1 ring-white/10 shadow-xl shadow-blue-950/50 transition duration-500 hover:-translate-y-1.5 hover:ring-teal-300/40"
          >
            <div className="relative aspect-[3/4]">
              <img
                src={c.img}
                alt={c.alt}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050c18] via-[#050c18]/25 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-200 backdrop-blur">
                {c.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-lg font-semibold leading-snug text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{c.body}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={EMAIL_HREF}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition hover:brightness-110"
        >
          Email Nikolas about your redesign
          <span aria-hidden>→</span>
        </a>
        <p className="text-xs text-white/45">
          Illustrative concept imagery — your site is designed around your own business and photos.
        </p>
      </div>
    </section>
  );
}

const PROCESS = [
  { img: IMAGES.planning, alt: "Planning a project with sticky notes", step: "Discover", body: "Your customers, your offer, what the site must make happen." },
  { img: IMAGES.wireframe, alt: "Sketching a website wireframe on paper", step: "Design", body: "Layout and imagery shaped around one clear path to enquiry." },
  { img: IMAGES.coding, alt: "Building a website on a laptop", step: "Build & launch", body: "Fast, mobile-first pages, checked on real screen sizes." },
];

/** Three-image process strip. */
export function ProcessVisual() {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 pb-4 sm:grid-cols-3 sm:px-8">
      {PROCESS.map((p, i) => (
        <figure
          key={p.step}
          className="group overflow-hidden rounded-[1.5rem] bg-white/[0.04] ring-1 ring-white/10 shadow-xl shadow-blue-950/40"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={p.img}
              alt={p.alt}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/70 to-transparent" />
            <span className="absolute bottom-3 left-4 text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
              Step {i + 1} · {p.step}
            </span>
          </div>
          <figcaption className="p-5 text-sm leading-relaxed text-white/65">{p.body}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Wide banner image with caption, for inner pages. */
export function PageBanner({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <figure className={`relative ${frame}`}>
        <div className="relative aspect-[16/9] sm:aspect-[21/9]">
          <img
            src={src}
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager" fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07101f]/85 via-[#07101f]/30 to-transparent" />
          <figcaption className="absolute bottom-5 left-5 max-w-md text-lg font-semibold leading-snug text-white sm:bottom-7 sm:left-7 sm:text-2xl">
            {caption}
          </figcaption>
        </div>
      </figure>
    </div>
  );
}

/** Two-image collage for About / Contact. */
export function CollageVisual({
  main,
  mainAlt,
  small,
  smallAlt,
  badge,
}: {
  main: string;
  mainAlt: string;
  small: string;
  smallAlt: string;
  badge: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div
        aria-hidden
        className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-teal-400/20 via-blue-600/25 to-transparent blur-2xl"
      />
      <div className={`relative ${frame}`}>
        <div className="relative aspect-[16/10]">
          <img
            src={main}
            alt={mainAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07101f]/75 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full bg-teal-400 px-4 py-1.5 text-xs font-bold text-[#04211c]">
            {badge}
          </span>
        </div>
      </div>
      <div className="absolute -bottom-6 right-4 hidden w-44 rotate-2 sm:block">
        <div className={`${frame} relative aspect-[4/3]`}>
          <img
            src={small}
            alt={smallAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

export const EMAIL = "nikolasdaniel491@gmail.com";
