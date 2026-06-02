import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";
import heroImg from "@/assets/hero-creators.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
      {/* background */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-primary">
            <Star className="w-3.5 h-3.5 fill-primary" />
            India's #1 Creator & Talent Platform
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center font-display font-bold text-balance text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight"
        >
          Show Your Talent.
          <br />
          Build Your Audience.
          <br />
          <span className="gradient-text">Earn Rewards.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-8 max-w-2xl text-center text-lg md:text-xl text-muted-foreground text-balance"
        >
          Join India's next-generation creator and talent platform where creators, artists,
          performers, influencers, and brands connect, compete, and grow together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-full gradient-primary-bg text-primary-foreground px-7 py-4 font-semibold shadow-glow hover:scale-105 transition-transform"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#creators"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-4 font-semibold hover:bg-white transition-colors"
          >
            <Play className="w-4 h-4 fill-primary text-primary" />
            Explore Talent
          </a>
        </motion.div>

        {/* hero visual */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="relative mt-16 md:mt-20 mx-auto max-w-5xl"
        >
          <div className="absolute -inset-4 gradient-primary-bg opacity-30 blur-3xl rounded-[3rem]" />
          <div className="relative rounded-3xl overflow-hidden shadow-card border border-white/40">
            <img
              src={heroImg}
              alt="ShowOff creators: dancers, singers, chefs, photographers, models, content creators"
              width={1536}
              height={1280}
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          </div>

          {/* Floating stat cards */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -left-8 top-1/3 glass rounded-2xl p-4 shadow-soft items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl gradient-primary-bg grid place-items-center text-white font-bold">★</div>
            <div>
              <div className="text-xs text-muted-foreground">Live Vote</div>
              <div className="font-bold text-sm">+12,847 today</div>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:flex absolute -right-8 bottom-1/3 glass rounded-2xl p-4 shadow-soft items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-pink/20 grid place-items-center text-pink">₹</div>
            <div>
              <div className="text-xs text-muted-foreground">Rewards earned</div>
              <div className="font-bold text-sm">₹2,450 this week</div>
            </div>
          </motion.div>
        </motion.div>

        {/* logos / trust strip */}
        <div className="mt-16 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">
            Trusted by creators & brands across India
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
            {["Myntra", "Nykaa", "boAt", "Zomato", "Mamaearth", "Sugar"].map((b) => (
              <span key={b} className="font-display font-bold text-lg md:text-xl text-muted-foreground">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
