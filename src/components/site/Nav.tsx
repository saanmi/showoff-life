import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";

const links = [
  { href: "#creators", label: "Creators" },
  { href: "#competitions", label: "Competitions" },
  { href: "#brands", label: "Brands" },
  { href: "#features", label: "Features" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all ${
            scrolled ? "glass shadow-soft" : "bg-transparent"
          }`}
        >
          <a href="#" className="flex items-center gap-2 font-display text-xl font-bold">
            <span className="grid place-items-center w-9 h-9 rounded-xl gradient-primary-bg shadow-glow">
              <Sparkles className="w-5 h-5 text-white" />
            </span>
            <span>ShowOff<span className="gradient-text">.life</span></span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="#cta" className="text-sm font-medium hover:text-primary">Sign in</a>
            <a
              href="#cta"
              className="rounded-full gradient-primary-bg text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-glow hover:scale-105 transition-transform"
            >
              Get Started
            </a>
          </div>

          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass rounded-2xl p-5 flex flex-col gap-4"
          >
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium">
                {l.label}
              </a>
            ))}
            <a href="#cta" className="rounded-full gradient-primary-bg text-primary-foreground px-5 py-2.5 text-sm font-semibold text-center">
              Get Started Free
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
