import { motion } from "framer-motion";
import { Video, PlaySquare, Users, Radio, Store, Handshake, Wallet, Bot, Trophy, ShieldCheck } from "lucide-react";
import { SectionHeader } from "./Section";

const features = [
  { icon: Video, title: "Talent Showcase", desc: "Pro-grade profiles for every craft" },
  { icon: PlaySquare, title: "Short Videos", desc: "Vertical feed built for discovery" },
  { icon: Users, title: "Community Building", desc: "Tribes, follows & deep fandom" },
  { icon: Radio, title: "Live Events", desc: "Go live, host shows, sell tickets" },
  { icon: Store, title: "Creator Marketplace", desc: "Sell skills, services & merch" },
  { icon: Handshake, title: "Brand Collaborations", desc: "Verified, paid partnerships" },
  { icon: Wallet, title: "Wallet & Rewards", desc: "Earn and withdraw in INR" },
  { icon: Bot, title: "AI Assistant Sho", desc: "Your personal growth co-pilot" },
  { icon: Trophy, title: "Talent Competitions", desc: "Weekly themed contests" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "Bank-grade payouts" },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Platform Features"
          title={<>Everything you need to <span className="gradient-text">go pro.</span></>}
        />
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
              className="rounded-2xl bg-card border border-border p-5 hover:-translate-y-1 hover:shadow-glow transition-all"
            >
              <div className="w-11 h-11 rounded-xl gradient-primary-bg grid place-items-center text-white shadow-glow">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display font-bold">{f.title}</h3>
              <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
