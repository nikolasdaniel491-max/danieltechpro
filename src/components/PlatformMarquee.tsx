const PLATFORMS = [
  "Shopify", "Wix", "Odoo", "Framer", "WordPress", "Webflow", "Squarespace", "Joomla",
];

export default function PlatformMarquee() {
  const items = [...PLATFORMS, ...PLATFORMS];
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[rgba(79,142,247,0.15)] bg-[#0B1027]/60 py-8">
      <div className="marquee flex w-max items-center gap-16 px-8">
        {items.map((p, i) => (
          <span
            key={i}
            className="font-display whitespace-nowrap text-2xl font-bold text-muted-foreground/70 grayscale transition hover:text-[#4F8EF7] hover:grayscale-0 hover:text-glow"
          >
            {p}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#090C1B] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#090C1B] to-transparent" />
    </div>
  );
}
