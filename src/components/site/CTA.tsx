import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative rounded-[2.5rem] overflow-hidden p-10 md:p-20 text-center gradient-hero-bg">
          <div className="absolute inset-0 mesh-bg opacity-60" />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative text-white"
          >
            <h2 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl tracking-tight text-balance">
              Ready to show the world<br /> what you can do?
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
              Join 100,000+ creators and 500+ brands already growing on ShowOff.life.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#" className="group inline-flex items-center gap-2 rounded-full bg-white text-primary px-8 py-4 font-semibold shadow-glow hover:scale-105 transition-transform">
                Join as Creator
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full glass-dark text-white px-8 py-4 font-semibold border-white/30 hover:bg-white/10 transition-colors">
                Join as Brand
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
