import { motion } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeader } from "./Section";

const faqs = [
  { q: "What is ShowOff.life?", a: "ShowOff.life is India's all-in-one creator platform. It combines a talent showcase, weekly competitions, fan rewards and a brand marketplace — so any artist can grow their audience and earn from their craft." },
  { q: "How do rewards work?", a: "You earn coins from votes, gifts, competitions and brand campaigns. Coins convert to INR and land in your in-app wallet — withdraw to your bank anytime, no minimum lock-in." },
  { q: "How can creators earn money?", a: "Five ways: fan gifts, weekly competition prizes (up to ₹50,000), brand collaborations, marketplace services, and live event tickets." },
  { q: "How do competitions work?", a: "Every Monday a new themed contest goes live — dance, music, food, fashion, photography. Submit one entry, the community votes, and the leaderboard pays out every Sunday." },
  { q: "How do brands collaborate with creators?", a: "Brands use our dashboard to discover, brief and pay verified creators. AI matchmaking, in-app chat, e-contracts and real-time campaign analytics — all in one place." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeader eyebrow="FAQ" title={<>Questions, <span className="gradient-text">answered.</span></>} />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl bg-card border border-border overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left p-5 hover:bg-secondary/30 transition-colors"
                >
                  <span className="font-display font-bold">{f.q}</span>
                  <span className="w-8 h-8 rounded-full bg-primary/10 grid place-items-center text-primary shrink-0 ml-3">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-5 pb-5 text-muted-foreground"
                  >
                    {f.a}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
