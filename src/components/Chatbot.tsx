import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, ArrowUpRight } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/2349036870131";

type Msg = { from: "bot" | "user"; text: string };

const QUICK = [
  "What services do you offer?",
  "How do I get started?",
  "What's your pricing?",
  "Contact Daniel Digital Studio",
];

function reply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("redesign")) {
    return "Website redesigns turn slow, outdated sites into clearer, faster customer journeys in 2–4 weeks. Start with a free redesign audit.";
  }
  if (s.includes("service")) {
    return "Daniel Digital Studio offers website design and redesign, Odoo ERP development, AI automation, eCommerce, Framer and no-code design, and digital growth strategy.";
  }
  if (s.includes("pricing") || s.includes("price") || s.includes("cost") || s.includes("budget")) {
    return "Pricing depends on the work involved. Send your project brief and Nikolas Daniel will reply within 24 hours.";
  }
  if (s.includes("start") || s.includes("contact") || s.includes("reach") || s.includes("hire")) {
    return "WhatsApp Nikolas Daniel on +234 903 687 0131 or send your details using the Contact form.";
  }
  if (s.includes("experience") || s.includes("about") || s.includes("who")) {
    return "Nikolas Daniel is a digital creator focused on website redesign, Odoo development, eCommerce, and AI automation for growing businesses.";
  }
  if (s.includes("platform") || s.includes("tools")) {
    return "We work with Shopify, Wix, Odoo, Framer, WordPress, Webflow, Squarespace, and Joomla.";
  }
  return "Great question! Contact Daniel Digital Studio using the form or WhatsApp. Nikolas Daniel replies within 24 hours.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "👋 Hi there! I'm the Daniel Digital Studio assistant. I can help with website redesigns, services, or getting started. What can I help you with today?" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: reply(text) }]);
    }, 500);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 z-50 flex h-[520px] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[rgba(79,142,247,0.4)] bg-[#0B1027]/95 shadow-[0_20px_60px_-10px_rgba(79,142,247,0.5)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/5 p-4">
              <div className="flex items-center gap-3">
                <div className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF]">
                  <MessageCircle size={18} className="text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 ring-2 ring-[#0B1027] blink-dot" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    Daniel Digital Studio Assistant
                    <span className="h-2 w-2 rounded-full bg-green-500 blink-dot" />
                  </div>
                  <div className="text-xs text-muted-foreground">Ask me anything about our services!</div>
                </div>
              </div>
              <button aria-label="Close chat" onClick={() => setOpen(false)} className="rounded-md p-1 text-muted-foreground hover:text-foreground">
                <X size={18} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      m.from === "user"
                        ? "bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white"
                        : "bg-white/5 text-foreground"
                    }`}
                  >
                    {m.text}
                    {m.from === "bot" && m.text.includes("+234 903 687 0131") && (
                      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4">
                        Message on WhatsApp <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
              {msgs.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {QUICK.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-[rgba(79,142,247,0.4)] px-3 py-1.5 text-xs text-foreground/90 hover:bg-[rgba(79,142,247,0.12)]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-white/5 p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-[#4F8EF7]"
              />
              <button type="submit" className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        title="Chat with Daniel Digital Studio"
        className="group fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#6C63FF] text-white shadow-[0_0_30px_rgba(79,142,247,0.6)] hover:scale-105 transition-transform"
      >
        <MessageCircle size={22} />
        <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-green-500 ring-2 ring-[#090C1B] blink-dot" />
      </button>
    </>
  );
}
