import { createFileRoute } from "@tanstack/react-router";
import { Mail, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import { IMAGES, PageBanner } from "@/components/Visuals";

const EMAIL_URL = "mailto:nikolasdaniel491@gmail.com";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nikolas Daniel — Daniel Digital Studio" },
      { name: "description", content: "Contact Nikolas Daniel at Daniel Digital Studio by email or through the project enquiry form. Replies within 24 hours." },
      { property: "og:title", content: "Contact Nikolas Daniel — Daniel Digital Studio" },
      { property: "og:description", content: "Start a website redesign or project enquiry with Nikolas Daniel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div>
      <section className="px-6 pt-16 pb-10 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            Let's Work <span className="text-[#4F8EF7] text-glow">Together</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Contact Nikolas Daniel at Daniel Digital Studio. Replies within 24 hours.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={EMAIL_URL}     className="btn-primary"><Mail size={16} /> Email nikolasdaniel491@gmail.com</a>
            <a href="#project-form" className="btn-ghost">Open Contact Form</a>
          </div>
        </Reveal>
      </section>

      <div className="pb-12">
        <PageBanner src={IMAGES.cafe} alt="A welcoming café interior" caption="Tell me about your business — I reply by email, usually within 24 hours." />
      </div>
      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="space-y-4">
            <a href={EMAIL_URL}     className="glass card-hover flex items-start gap-4 p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                <div className="mt-1 font-medium break-all text-foreground">nikolasdaniel491@gmail.com</div>
                <div className="mt-1 text-xs text-muted-foreground">Replies within 24 hours</div>
              </div>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            id="project-form"
            onSubmit={(e) => {
              e.preventDefault();
              const fields = new FormData(e.currentTarget);
              const message = [
                `Name: ${String(fields.get("name") ?? "")}`,
                `Email: ${String(fields.get("email") ?? "")}`,
                `Service: ${String(fields.get("service") ?? "")}`,
                `Timeline: ${String(fields.get("timeline") ?? "")}`,
                `Project: ${String(fields.get("description") ?? "")}`,
              ].join("\n");
              window.location.href = `${EMAIL_URL}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(message)}`;
            }}
            className="glass p-6 md:p-8"
          >
              <div className="space-y-5">
                <Field label="Full Name">
                  <input required name="name" type="text" className={inputCls} placeholder="Your name" />
                </Field>
                <Field label="Email Address">
                  <input required name="email" type="email" className={inputCls} placeholder="you@company.com" />
                </Field>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Service Needed">
                    <select required name="service" className={inputCls} defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>Web Design</option>
                      <option>Website Redesign</option>
                      <option>Odoo Development</option>
                      <option>AI Automation</option>
                      <option>eCommerce</option>
                      <option>Other</option>
                    </select>
                  </Field>
                  <Field label="Ideal Timeline">
                    <select required name="timeline" className={inputCls} defaultValue="">
                      <option value="" disabled>Select a timeline</option>
                      <option>As soon as possible</option>
                      <option>Within a month</option>
                      <option>In 1-3 months</option>
                      <option>Just exploring for now</option>
                    </select>
                  </Field>
                </div>
                <Field label="Project Description">
                  <textarea required name="description" rows={5} className={inputCls} placeholder="Tell us what you’d like to improve and any important details." />
                </Field>
                <button type="submit" className="btn-primary w-full justify-center">
                  Continue by email <Send size={16} />
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Email only · replies within 24 hours
                </p>
              </div>
          </form>
        </Reveal>
      </section>
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-[rgba(79,142,247,0.25)] bg-[rgba(255,255,255,0.04)] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-[#4F8EF7] focus:ring-2 focus:ring-[#4F8EF7]/30";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
