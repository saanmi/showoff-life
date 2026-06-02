import { motion } from "framer-motion";
import { Video, Trophy, Heart, Briefcase } from "lucide-react";
import { SectionHeader } from "./Section";

const pillars = [
  { icon: Video, title: "Showcase", desc: "Post videos, photos & creative content" },
  { icon: Heart, title: "Engage", desc: "Receive votes, gifts and grow your fanbase" },
  { icon: Trophy, title: "Compete", desc: "Join weekly challenges and win rewards" },
  { icon: Briefcase, title: "Collaborate", desc: "Partner with top Indian brands" },
];

export default function WhatIs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="What is ShowOff.life?"
          title={<>One platform. <span className="gradient-text">Every talent.</span></>}
          desc="ShowOff.life is the all-in-one stage where anyone can showcase their talent through videos, photos and creative content — participate in competitions, receive votes, earn rewards, connect with brands, and grow their audience."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl bg-card p-6 md:p-8 shadow-soft border border-border hover:shadow-glow hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl gradient-primary-bg grid place-items-center text-white shadow-glow mb-5">
                <p.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
