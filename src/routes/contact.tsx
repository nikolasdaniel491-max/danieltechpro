import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Mail, Send } from "lucide-react";
import { BOOK_CALL_HREF, EMAIL } from "@/components/SiteChrome";
import { Faq, IMAGES, PageHero, SectionHead } from "@/components/Sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nikolas Daniel | Daniel Digital Studio" },
      {
        name: "description",
        content:
          "Contact Nikolas Daniel at Daniel Digital Studio by email about a website redesign, local SEO or website management.",
      },
    ],
  }),
  component: ContactPage,
});

const inputClass =
  "w-full rounded-2xl border border-border bg-cream/60 px-4 py-3.5 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25";

function ContactPage() {
  const [form, setForm] = useState({ name: "", business: "", website: "", message: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.business || form.name || "your website"}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Business: ${form.business}`,
        `Current website: ${form.website || "None yet"}`,
        "",
        form.message,
      ].join("\n"),
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a call or start with a short email."
        copy="Tell me about your business and what your website should do better. I read every message myself and reply personally."
        image={IMAGES.heroSmall}
        imageAlt="A customer paying at a small business counter"
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead
              eyebrow="Book a call or email"
              title="One inbox. One person."
              copy="Prefer to talk first? Book a call by email, or write directly. Your email comes straight to me, with no ticket queue."
          />
          <a href={BOOK_CALL_HREF} className="btn btn-primary mt-8">Book a call</a>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">The button opens an email ready to complete with your name, business, website, what you want help with, and your preferred day, time and timezone.</p>
            <a
              href={`mailto:${EMAIL}`}
              className="lift mt-9 flex items-center gap-4 rounded-[1.75rem] bg-ink p-7 text-white"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-ink">
                <Mail className="h-7 w-7" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-white/55">Email Nikolas</span>
                <span className="mt-1 block break-all text-lg font-bold">{EMAIL}</span>
              </span>
              <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-amber-400" />
            </a>
            <ul className="mt-8 space-y-3 text-muted-foreground">
              {[
                "A link to your current site, if you have one",
                "What you sell, and who you sell it to",
                "The one thing you most want the site to fix",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <form onSubmit={submit} className="rounded-[2rem] bg-white p-7 ring-1 ring-border sm:p-9">
            <h2 className="text-2xl font-bold text-foreground">Draft your email</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Fill this in and it opens in your email app, ready to send to me. Nothing is stored on this site.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">Your name</span>
                <input required value={form.name} onChange={set("name")} className={inputClass} placeholder="Your name" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-foreground">Business name</span>
                <input required value={form.business} onChange={set("business")} className={inputClass} placeholder="Your business" />
              </label>
            </div>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-foreground">Current website, if any</span>
              <input value={form.website} onChange={set("website")} className={inputClass} placeholder="https://" inputMode="url" />
            </label>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-foreground">What would you like help with?</span>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={set("message")}
                className={inputClass}
                placeholder="A few honest lines are plenty."
              />
            </label>
            <button type="submit" className="btn btn-primary mt-7 w-full sm:w-auto">
              <Send className="h-4 w-4" /> Open in my email app
            </button>
          </form>
        </div>
      </section>
      <section className="bg-surface-2/60 py-20 sm:py-24">
        <div className="wrap max-w-5xl">
          <SectionHead center eyebrow="Questions" title="Before you write" />
          <Faq limit={4} />
        </div>
      </section>
    </>
  );
}
