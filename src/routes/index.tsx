import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  Leaf,
  PackageCheck,
  MapPin,
  Menu,
  X,
  Sprout,
} from "lucide-react";
import { useState } from "react";
import heroUrl from "@/assets/indoten-hero.jpg";
import productsUrl from "@/assets/indoten-products.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Indoten Co. Ltd. | Bringing the world's flavors to Japan" },
      {
        name: "description",
        content:
          "Tokyo-based importer and wholesale distributor of spices, herbs, and seasonings. Discover Indoten Co. Ltd., serving wholesale customers across Japan.",
      },
      { property: "og:title", content: "Indoten Co. Ltd. | Global flavors. Local trust." },
      {
        property: "og:description",
        content:
          "International spices, herbs, and seasonings for wholesale customers across Japan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = [
  {
    name: "Spices",
    number: "01",
    description:
      "Rich aromas. Vibrant colors. The essential ingredients that bring every dish to life.",
    position: "left",
  },
  {
    name: "Herbs",
    number: "02",
    description:
      "Naturally fragrant herbs, sourced from international markets for distinctive flavor.",
    position: "center",
  },
  {
    name: "Seasonings",
    number: "03",
    description: "A world of flavor in every blend, made for the diverse needs of your business.",
    position: "right",
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Indoten home">
          <Sprout strokeWidth={1.4} />
          <span>
            INDOTEN<small>CO. LTD. · TOKYO, JAPAN</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">Our story</a>
          <a href="#products">Our products</a>
          <a href="#why-indoten">Why Indoten</a>
        </nav>
        <a className="button header-contact" href="#contact">
          Let's connect <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {[
              ["Our story", "about"],
              ["Our products", "products"],
              ["Why Indoten", "why-indoten"],
              ["Let's connect", "contact"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section className="hero">
          <img
            src={heroUrl}
            alt="Bowls of turmeric, paprika and cumin with whole spices on a dark wooden table"
            fetchPriority="high"
            className="hero-image"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>
              Bringing the world’s
              <br />
              flavors <em>to Japan.</em>
            </h1>
            <p>
              Exceptional spices, herbs, and seasonings.
              <br />
              Sourced globally. Delivered with care.
            </p>
            <a href="#products" className="button">
              Explore our products <ArrowUpRight size={18} />
            </a>
            <div className="hero-note">
              <span /> YOUR WHOLESALE PARTNER IN JAPAN
            </div>
          </div>
          <div className="hero-bottom">
            <span>ROOTED IN EXPERIENCE. DRIVEN BY FLAVOR.</span>
            <a href="#about">
              Discover Indoten <ArrowRight size={15} />
            </a>
          </div>
        </section>
        <div className="trust-strip">
          <span>
            <Globe2 /> International sourcing
          </span>
          <i />
          <span>
            <Leaf /> A diverse product range
          </span>
          <i />
          <span>
            <PackageCheck /> Wholesale across Japan
          </span>
        </div>
        <section id="about" className="section about-section">
          <div>
            <h2>
              Global flavors.
              <br />
              <em>Lasting relationships.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              Based in Tokyo, Indoten Co. Ltd. connects international markets with wholesale
              customers across Japan through a diverse range of spices, herbs, and seasonings.
            </p>
            <p>
              Established in January 2026, our company is built on management experience across
              various companies. That foundation brings deep market understanding, effective
              marketing, and trusted customer relationships to everything we do.
            </p>
            <a className="text-link" href="#contact">
              Grow with us <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
        <div className="stats section">
          <div>
            <strong>
              2026<span> / JANUARY</span>
            </strong>
            <p>The beginning of our journey</p>
          </div>
          <div>
            <strong>
              800K<span>+ USD</span>
            </strong>
            <p>Sales in our first eight months</p>
          </div>
          <div>
            <strong>
              Japan<span>-WIDE</span>
            </strong>
            <p>Focused on wholesale customers</p>
          </div>
        </div>
        <section id="products" className="section products-section">
          <div className="section-heading">
            <div>
              <h2>
                Small ingredients.
                <br />
                <em>Extraordinary possibilities.</em>
              </h2>
            </div>
            <p>
              From everyday essentials to distinctive flavors,
              <br />
              discover the heart of our wholesale offering.
            </p>
          </div>
          <div className="product-grid">
            {categories.map((category) => (
              <a className="product-card" key={category.name} href="#contact">
                <div
                  className="product-photo"
                  style={{
                    backgroundImage: `url(${productsUrl})`,
                    backgroundPosition: category.position,
                  }}
                  role="img"
                  aria-label={`${category.name} in rustic bowls`}
                >
                  <span>{category.number} / INDOTEN COLLECTION</span>
                </div>
                <div className="product-title">
                  <h3>{category.name}</h3>
                  <ArrowUpRight size={23} />
                </div>
                <p>{category.description}</p>
              </a>
            ))}
          </div>
          <p className="product-footnote">
            Sourced internationally. Supplied wholesale. <span>For your business.</span>
          </p>
        </section>
        <section id="why-indoten" className="why-section">
          <div className="section why-inner">
            <div>
              <h2>
                More than a supplier.
                <br />
                <em>A partner in your growth.</em>
              </h2>
              <p>
                We combine international sourcing with local market understanding to help your
                business move forward.
              </p>
            </div>
            <div className="values">
              <article>
                <Globe2 />
                <div>
                  <h3>International perspective</h3>
                  <p>
                    A diverse range of ingredients from global markets, brought closer to your
                    business.
                  </p>
                </div>
              </article>
              <article>
                <Sprout />
                <div>
                  <h3>Experience that matters</h3>
                  <p>
                    Management expertise across companies, with a strong understanding of customers
                    and markets.
                  </p>
                </div>
              </article>
              <article>
                <PackageCheck />
                <div>
                  <h3>Built on relationships</h3>
                  <p>
                    Wholesale distribution grounded in established customer connections and a
                    long-term outlook.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="contact" className="section contact-section">
          <div>
            <h2>
              Your next chapter
              <br />
              starts with <em>good ingredients.</em>
            </h2>
            <p>
              Looking for a wholesale partner in Japan?
              <br />
              We look forward to connecting with your business.
            </p>
          </div>
          <div className="contact-card">
            <h3>Indoten Co. Ltd.</h3>
            <p className="address">
              <MapPin size={20} />
              <span>
                2-45-8 Akabane, Kita-ku
                <br />
                Tokyo, Japan
              </span>
            </p>
            <div className="director">
              <span>MANAGING DIRECTOR</span>
              <strong>Swami Uma Shanker</strong>
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Tokyo%2C+Kita-ku%2C+Akabane+2-45-8"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              View location <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-opening">
            <p>
              Global flavors.
              <br />
              <em>Local trust.</em>
            </p>
            <a className="footer-connect" href="#contact">
              Let’s grow together <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
          <div className="footer-grid">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="Indoten home">
                <Sprout strokeWidth={1.4} aria-hidden="true" />
                <span>
                  INDOTEN<small>CO. LTD. · TOKYO, JAPAN</small>
                </span>
              </a>
              <p>
                Bringing spices, herbs, and seasonings from international markets to wholesale
                customers across Japan.
              </p>
              <span className="footer-origin">
                <Globe2 size={15} aria-hidden="true" /> Sourced globally. Rooted in Tokyo.
              </span>
            </div>
            <nav className="footer-navigation" aria-label="Footer navigation">
              <h2>Explore Indoten</h2>
              <a href="#about">Our story</a>
              <a href="#products">Our products</a>
              <a href="#why-indoten">Why Indoten</a>
              <a href="#contact">Let’s connect</a>
            </nav>
            <div className="footer-location">
              <h2>Find us in Tokyo</h2>
              <address>
                2-45-8 Akabane, Kita-ku
                <br />
                Tokyo, Japan
              </address>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Tokyo%2C+Kita-ku%2C+Akabane+2-45-8"
                target="_blank"
                rel="noreferrer"
              >
                View on Google Maps <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p>
                <span>Managing director</span>Swami Uma Shanker
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Indoten Co. Ltd. All rights reserved.</span>
            <span>International ingredients. Lasting relationships.</span>
            <a href="#top">
              Back to top <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
