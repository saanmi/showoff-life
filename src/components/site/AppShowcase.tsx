import { motion } from "framer-motion";
import { SectionHeader } from "./Section";
import appImg from "@/assets/app-mockup.jpg";
import { Home, User, Trophy, Wallet, Plus } from "lucide-react";

const screens = [
  { icon: Home, label: "Feed" },
  { icon: User, label: "Profile" },
  { icon: Trophy, label: "Competition" },
  { icon: Wallet, label: "Wallet" },
  { icon: Plus, label: "Upload" },
];

export default function AppShowcase() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Mobile App"
              title={<>Your stage. <span className="gradient-text">In your pocket.</span></>}
              desc="Native iOS & Android. Buttery-smooth, designed for the next generation of Indian creators."
            />
            <div className="mt-8 grid grid-cols-5 gap-3">
              {screens.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-2xl bg-card border border-border p-4 text-center hover:border-primary/40 transition-colors"
                >
                  <s.icon className="w-5 h-5 text-primary mx-auto" />
                  <div className="text-xs font-semibold mt-2">{s.label}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-semibold">
                Download on iOS
              </button>
              <button className="rounded-full glass px-6 py-3 text-sm font-semibold">
                Get it on Android
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-10 gradient-primary-bg opacity-30 blur-3xl rounded-full" />
            <motion.img
              src={appImg}
              alt="ShowOff mobile app"
              loading="lazy"
              width={1280}
              height={1536}
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto w-full max-w-md drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
