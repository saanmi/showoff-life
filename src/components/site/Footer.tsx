import { Sparkles, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 font-display text-xl font-bold">
              <span className="grid place-items-center w-9 h-9 rounded-xl gradient-primary-bg">
                <Sparkles className="w-5 h-5 text-white" />
              </span>
              <span>ShowOff<span className="gradient-text">.life</span></span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-sm">
              India's next-generation creator and talent platform. Show your talent, build your audience, earn rewards.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Twitter, Youtube, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass grid place-items-center hover:gradient-primary-bg hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">About</a></li>
              <li><a href="#" className="hover:text-foreground">Careers</a></li>
              <li><a href="#" className="hover:text-foreground">Contact</a></li>
              <li><a href="#" className="hover:text-foreground">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground">Community Guidelines</a></li>
              <li><a href="#" className="hover:text-foreground">Creator Agreement</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© 2026 ShowOff.life — Made with ♥ in India.</div>
          <div>Empowering 100,000+ creators across the country.</div>
        </div>
      </div>
    </footer>
  );
}
