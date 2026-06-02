import { motion } from "framer-motion";
import { Trophy, Vote, Award, Crown } from "lucide-react";
import { SectionHeader } from "./Section";

const leaderboard = [
  { rank: 1, name: "Aanya Kapoor", handle: "@aanya.dances", votes: "248,392", prize: "₹50,000", color: "from-yellow-400 to-orange-500" },
  { rank: 2, name: "Rohan Mehta", handle: "@rohanmusic", votes: "192,108", prize: "₹25,000", color: "from-gray-300 to-gray-500" },
  { rank: 3, name: "Tanvi Sharma", handle: "@tanvichef", votes: "156,440", prize: "₹10,000", color: "from-amber-600 to-amber-800" },
  { rank: 4, name: "Karan Singh", handle: "@karan.shoots", votes: "134,201", prize: "₹5,000", color: "from-primary to-pink" },
  { rank: 5, name: "Meera Iyer", handle: "@meerastyle", votes: "112,876", prize: "₹5,000", color: "from-primary to-pink" },
];

export default function Competitions() {
  return (
    <section id="competitions" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Weekly Competitions"
          title={<>Compete. Win. <span className="gradient-text">Get Recognized.</span></>}
          desc="Weekly talent challenges, fan voting, live leaderboards and cash prizes — every week is a chance to be the next big thing."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-8 items-center">
          {/* Features */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Trophy, title: "Weekly Challenges", desc: "New themes every Monday" },
              { icon: Vote, title: "Fan Voting", desc: "Your audience decides" },
              { icon: Award, title: "Cash Rewards", desc: "Up to ₹50,000 weekly" },
              { icon: Crown, title: "Winner Spotlight", desc: "Featured on homepage" },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl glass p-5 shadow-soft"
              >
                <f.icon className="w-6 h-6 text-primary" />
                <h4 className="mt-3 font-display font-bold">{f.title}</h4>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Leaderboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 gradient-primary-bg opacity-30 blur-3xl rounded-[2rem]" />
            <div className="relative rounded-3xl bg-card shadow-card border border-border overflow-hidden">
              <div className="gradient-primary-bg p-6 text-white flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider opacity-80">Live Leaderboard</div>
                  <div className="font-display text-2xl font-bold">Dance Off · Week 32</div>
                </div>
                <div className="text-right">
                  <div className="text-xs opacity-80">Prize pool</div>
                  <div className="font-bold text-2xl">₹95,000</div>
                </div>
              </div>
              <div className="divide-y divide-border">
                {leaderboard.map((l, i) => (
                  <motion.div
                    key={l.rank}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${l.color} grid place-items-center font-display font-bold text-white`}>
                      {l.rank}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{l.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{l.handle}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">{l.votes}</div>
                      <div className="text-xs text-primary font-semibold">{l.prize}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
