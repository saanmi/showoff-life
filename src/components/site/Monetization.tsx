import { motion } from "framer-motion";
import { Wallet, TrendingUp, ArrowDownToLine } from "lucide-react";
import { SectionHeader } from "./Section";

const features = [
  "Coin Rewards", "Gifts from Fans", "Competition Rewards",
  "Brand Collaborations", "Wallet System", "Withdraw Earnings",
];

export default function Monetization() {
  return (
    <section className="relative py-24 md:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Monetization"
          title={<>Turn talent into <span className="gradient-text">earnings.</span></>}
          desc="Every vote, gift and collaboration deposits straight into your wallet. Withdraw anytime."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10 items-center">
          {/* Wallet mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-8 bg-pink/30 blur-3xl rounded-full" />
            <div className="relative rounded-3xl gradient-primary-bg p-1 shadow-card">
              <div className="rounded-[1.4rem] bg-card p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl gradient-primary-bg grid place-items-center text-white">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">My Wallet</div>
                      <div className="font-semibold">ShowOff Pay</div>
                    </div>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary font-semibold px-2.5 py-1 rounded-full">VERIFIED</span>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-muted-foreground">Available balance</div>
                  <div className="font-display text-5xl font-bold mt-1">₹ 48,392</div>
                  <div className="mt-2 inline-flex items-center gap-1 text-sm text-green-600 font-semibold">
                    <TrendingUp className="w-4 h-4" /> +₹12,450 this month
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <button className="rounded-xl gradient-primary-bg text-white py-3 text-sm font-semibold shadow-glow">
                    <ArrowDownToLine className="w-4 h-4 mx-auto mb-1" /> Withdraw
                  </button>
                  <button className="rounded-xl bg-secondary py-3 text-sm font-semibold">Convert</button>
                  <button className="rounded-xl bg-secondary py-3 text-sm font-semibold">History</button>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    { from: "Fan gift · @priya_19", amt: "+₹250", color: "text-pink" },
                    { from: "Dance Off · Rank 3", amt: "+₹10,000", color: "text-primary" },
                    { from: "Brand · Nykaa campaign", amt: "+₹15,000", color: "text-green-600" },
                  ].map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-center justify-between rounded-xl bg-secondary/60 px-4 py-3"
                    >
                      <span className="text-sm">{r.from}</span>
                      <span className={`font-bold ${r.color}`}>{r.amt}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl bg-card border border-border p-5 hover:border-primary/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 grid place-items-center text-primary font-bold">
                  {i + 1}
                </div>
                <h4 className="mt-3 font-semibold">{f}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
