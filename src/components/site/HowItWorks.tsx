import { motion } from "framer-motion";
import { SectionHeader } from "./Section";

const steps = [
  { n: "01", t: "Create Profile", d: "Sign up free and craft your creator identity in minutes." },
  { n: "02", t: "Upload Talent", d: "Drop videos, photos or reels showing what you do best." },
  { n: "03", t: "Get Votes & Followers", d: "Your work hits the feed. Watch the love roll in." },
  { n: "04", t: "Join Competitions", d: "Enter weekly contests and climb the leaderboard." },
  { n: "05", t: "Earn Rewards", d: "Cash, gifts and brand deals — straight to your wallet." },
  { n: "06", t: "Grow Your Brand", d: "Become a verified creator and launch your career." },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="How It Works"
          title={<>Six steps to <span className="gradient-text">stardom.</span></>}
        />
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative rounded-3xl bg-card border border-border p-7 overflow-hidden group"
            >
              <div className="absolute -top-6 -right-6 font-display text-[8rem] font-bold gradient-text opacity-10 leading-none">
                {s.n}
              </div>
              <div className="relative">
                <span className="inline-block text-xs font-semibold tracking-widest text-primary">STEP {s.n}</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{s.t}</h3>
                <p className="mt-2 text-muted-foreground">{s.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
