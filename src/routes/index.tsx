import { createFileRoute } from "@tanstack/react-router";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import WhatIs from "@/components/site/WhatIs";
import ForCreators from "@/components/site/ForCreators";
import Competitions from "@/components/site/Competitions";
import Monetization from "@/components/site/Monetization";
import ForBrands from "@/components/site/ForBrands";
import Features from "@/components/site/Features";
import HowItWorks from "@/components/site/HowItWorks";
import Testimonials from "@/components/site/Testimonials";
import Stats from "@/components/site/Stats";
import AppShowcase from "@/components/site/AppShowcase";
import FAQ from "@/components/site/FAQ";
import CTA from "@/components/site/CTA";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShowOff.life — Show Your Talent. Build Your Audience. Earn Rewards." },
      { name: "description", content: "India's next-generation creator and talent platform. Showcase your skills, join weekly competitions, collaborate with brands and earn rewards on ShowOff.life." },
      { property: "og:title", content: "ShowOff.life — India's Creator & Talent Platform" },
      { property: "og:description", content: "Showcase talent, win competitions, collaborate with brands and earn rewards on ShowOff.life." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <WhatIs />
        <ForCreators />
        <Competitions />
        <Monetization />
        <ForBrands />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Stats />
        <AppShowcase />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
