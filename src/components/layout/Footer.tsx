import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";

import { Brand } from "@/components/common/Brand";
import { RichText } from "@/components/common/RichText";
import { company, contactLink, footer, navLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-opening">
          <p>
            <RichText text={footer.slogan} />
          </p>
          <a className="footer-connect" href={contactLink.href}>
            {footer.ctaLabel} <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>{footer.about}</p>
            <span className="footer-origin">
              <Globe2 size={15} aria-hidden="true" /> {footer.origin}
            </span>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>{footer.navTitle}</h2>
            {[...navLinks, contactLink].map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-location">
            <h2>{footer.locationTitle}</h2>
            <address>
              <RichText text={company.address.join("\n")} />
            </address>
            <a href={company.mapsUrl} target="_blank" rel="noreferrer">
              {footer.mapLinkLabel} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <p>
              <span>{footer.directorLabel}</span>
              {company.director}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.closingLine}</span>
          <a href="#top">
            {footer.backToTop} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
