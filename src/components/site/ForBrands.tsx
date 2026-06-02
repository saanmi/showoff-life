import { motion } from "framer-motion";
import { Search, Target, BarChart3, MessageCircle, Users, Activity } from "lucide-react";
import { SectionHeader } from "./Section";

export default function ForBrands() {
  return (
    <section id="brands" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="For Brands"
          title={<>Find <span className="gradient-text">authentic creators.</span></>}
          desc="Discover, vet and collaborate with verified Indian creators. Launch campaigns, track performance and scale influencer marketing — all in one dashboard."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-10 items-center">
          {/* Brand dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-[2rem]" />
            <div className="relative rounded-3xl bg-card shadow-card border border-border overflow-hidden">
              {/* topbar */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-secondary/30">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">brand.showoff.life</div>
                <div className="w-12" />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">Brand Studio</div>
                    <div className="font-display text-xl font-bold">Summer Glow Campaign</div>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-semibold px-2.5 py-1 rounded-full">LIVE</span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { label: "Reach", value: "2.4M", icon: Users },
                    { label: "Engagement", value: "18.7%", icon: Activity },
                    { label: "ROI", value: "5.2x", icon: BarChart3 },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-secondary/60 p-3">
                      <s.icon className="w-4 h-4 text-primary mb-2" />
                      <div className="font-display text-xl font-bold">{s.value}</div>
                      <div className="text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Matched creators</div>
                <div className="mt-3 space-y-2">
                  {[
                    { n: "Aanya Kapoor", t: "Dance · 240k", m: "98%" },
                    { n: "Meera Iyer", t: "Fashion · 180k", m: "94%" },
                    { n: "Karan Singh", t: "Photo · 120k", m: "91%" },
                  ].map((c) => (
                    <div key={c.n} className="flex items-center gap-3 rounded-xl bg-secondary/40 p-3">
                      <div className="w-10 h-10 rounded-full gradient-primary-bg" />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm">{c.n}</div>
                        <div className="text-xs text-muted-foreground">{c.t}</div>
                      </div>
                      <span className="text-xs font-bold text-primary">{c.m} match</span>
                      <button className="text-xs rounded-full gradient-primary-bg text-white px-3 py-1.5 font-semibold">Invite</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Search, t: "Discover Talent", d: "Search across 100k+ verified creators" },
              { icon: Target, t: "Launch Campaigns", d: "Brief creators in minutes" },
              { icon: MessageCircle, t: "Collaborate Directly", d: "In-app chat & contracts" },
              { icon: BarChart3, t: "Track Performance", d: "Real-time analytics & ROI" },
              { icon: Users, t: "Manage Influencers", d: "All your partners in one CRM" },
              { icon: Activity, t: "AI Matchmaking", d: "Get the perfect creator fit" },
            ].map((f, i) => (
              <motion.div
                key={f.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl bg-card border border-border p-5 hover:shadow-soft transition-shadow"
              >
                <f.icon className="w-6 h-6 text-primary" />
                <h4 className="mt-3 font-semibold">{f.t}</h4>
                <p className="text-xs text-muted-foreground mt-1">{f.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
