import { motion } from "framer-motion";
import { SectionHeader } from "./Section";

const items = [
  {
    quote: "I went from 200 followers to 80k in 3 months. Won the dance challenge and earned ₹35,000 in week one.",
    name: "Aanya K.", role: "Dancer · Mumbai",
  },
  {
    quote: "ShowOff matched me with three beauty brands. I quit my day job to create full-time.",
    name: "Meera I.", role: "Fashion Creator · Bengaluru",
  },
  {
    quote: "The wallet & instant payouts are unreal. No other platform pays this fast.",
    name: "Rohan M.", role: "Singer · Delhi",
  },
  {
    quote: "We launched a national campaign in 5 days. Best creator marketplace in India.",
    name: "Priya S.", role: "Marketing Head, Mamaearth",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Stories"
          title={<>Loved by <span className="gradient-text">creators & brands.</span></>}
        />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-3xl bg-card p-6 border border-border shadow-soft hover:shadow-glow transition-shadow flex flex-col"
            >
              <div className="text-primary text-3xl font-display">"</div>
              <p className="text-sm leading-relaxed flex-1">{t.quote}</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary-bg" />
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
