import { motion } from "framer-motion";
import { Sparkles, Users, Trophy, Coins, Gift, Handshake, Crown } from "lucide-react";
import { SectionHeader } from "./Section";
import c1 from "@/assets/creator-1.jpg";
import c2 from "@/assets/creator-2.jpg";
import c3 from "@/assets/creator-3.jpg";
import c4 from "@/assets/creator-4.jpg";

const cards = [
  { icon: Sparkles, title: "Showcase Talent", desc: "Upload videos, reels & photos. Stand out from the crowd." },
  { icon: Users, title: "Build a Fanbase", desc: "Grow your audience with built-in discovery tools." },
  { icon: Trophy, title: "Join Competitions", desc: "Weekly contests in dance, music, food, fashion and more." },
  { icon: Coins, title: "Earn Rewards", desc: "Convert your fame into real income with the wallet system." },
  { icon: Gift, title: "Receive Gifts", desc: "Get virtual gifts from fans that turn into earnings." },
  { icon: Handshake, title: "Brand Collabs", desc: "Get matched with top brands looking for your vibe." },
  { icon: Crown, title: "Personal Brand", desc: "Build a verified profile that becomes your portfolio." },
];

export default function ForCreators() {
  return (
    <section id="creators" className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="For Creators"
          title={<>Built for the <span className="gradient-text">creators of tomorrow</span></>}
          desc="Whether you sing, dance, cook, paint, model, or vlog — ShowOff turns your craft into a career."
        />

        {/* Creator faces marquee */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[c1, c2, c3, c4].map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-3xl overflow-hidden aspect-[3/4] group"
            >
              <img src={src} alt={`Creator ${i + 1}`} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                <div className="text-xs opacity-80">@creator{i + 1}</div>
                <div className="font-bold flex items-center gap-1">
                  {["Dance", "Music", "Fashion", "Food"][i]}
                  <span className="ml-auto text-xs bg-white/20 backdrop-blur px-2 py-0.5 rounded-full">★ 4.{9 - i}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="rounded-2xl bg-card p-6 border border-border hover:border-primary/40 transition-colors"
            >
              <c.icon className="w-7 h-7 text-primary" />
              <h3 className="mt-4 font-display font-bold text-lg">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
