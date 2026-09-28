import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MessageSquare, Send, ExternalLink } from "lucide-react";
import Reveal from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Daniel Tech" },
      { name: "description", content: "Tell us about your project. We reply within 24 hours. Web, Odoo, AI automation, eCommerce." },
      { property: "og:title", content: "Contact — Daniel Tech" },
      { property: "og:description", content: "Tell us about your project — we reply within 24 hours." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="px-6 pt-16 pb-10 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold md:text-6xl">
            Let's Work <span className="text-[#4F8EF7] text-glow">Together</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="space-y-4">
            <a href="mailto:danielagency528@gmail.com" className="glass card-hover flex items-start gap-4 p-6">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white">
                <Mail size={20} />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                <div className="mt-1 truncate font-medium text-foreground">danielagency528@gmail.com</div>
                <div className="mt-1 text-xs text-muted-foreground">Direct line — replies within 24h</div>
              </div>
            </a>

            <a
              href="https://www.fiverr.com/sellers/danielgabriel0"
              target="_blank"
              rel="noreferrer"
              className="glass card-hover flex items-start gap-4 p-6"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#1dbf73] text-white font-bold">
                fi
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Fiverr</div>
                <div className="mt-1 flex items-center gap-1.5 font-medium text-foreground">
                  danielgabriel0 <ExternalLink size={14} className="text-muted-foreground" />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">Hire on the Fiverr marketplace</div>
              </div>
            </a>

            <div className="glass p-6">
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#4F8EF7] text-white">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Chatbot</div>
                  <div className="mt-1 font-medium text-foreground">Or chat with our AI assistant ↘</div>
                  <div className="mt-1 text-xs text-muted-foreground">Bottom-right corner, always online</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="glass p-6 md:p-8"
          >
            {sent ? (
              <div className="grid place-items-center py-20 text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white shadow-[0_0_40px_rgba(79,142,247,0.6)]">
                  <Send size={22} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold">Message sent!</h3>
                <p className="mt-2 text-sm text-muted-foreground">We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <Field label="Full Name">
                  <input required type="text" className={inputCls} placeholder="Jane Doe" />
                </Field>
                <Field label="Email Address">
                  <input required type="email" className={inputCls} placeholder="jane@company.com" />
                </Field>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Service Needed">
                    <select required className={inputCls} defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option>Web Design</option>
                      <option>Odoo Development</option>
                      <option>AI Automation</option>
                      <option>eCommerce</option>
                      <option>Other</option>
                    </select>
                  </Field>
                  <Field label="Project Budget">
                    <select required className={inputCls} defaultValue="">
                      <option value="" disabled>Select budget</option>
                      <option>Under $500</option>
                      <option>$500–$1,000</option>
                      <option>$1,000–$5,000</option>
                      <option>$5,000+</option>
                    </select>
                  </Field>
                </div>
                <Field label="Project Description">
                  <textarea required rows={5} className={inputCls} placeholder="Tell us about your goals, timeline, and any details that matter." />
                </Field>
                <button type="submit" className="btn-primary w-full justify-center">
                  Send Message <Send size={16} />
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  ⚡ Average response time: under 24 hours · 30+ projects delivered worldwide
                </p>
              </div>
            )}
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
