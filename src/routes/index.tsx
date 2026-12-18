import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { WhyIndoten } from "@/components/sections/WhyIndoten";
import { seo } from "@/content/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.shareTitle },
      { property: "og:description", content: seo.shareDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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
        <WhyIndoten />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
