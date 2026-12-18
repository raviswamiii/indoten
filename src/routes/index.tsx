import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyUs } from "@/components/sections/WhyUs";
import { homeHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: homeHead,
  component: HomePage,
});

function HomePage() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Stats />
        <Products />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
