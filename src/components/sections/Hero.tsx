import { ArrowRight, ArrowUpRight } from "lucide-react";

import { RichText } from "@/components/common/RichText";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section className="hero">
      <img
        src={hero.image}
        srcSet={hero.imageSrcSet}
        sizes="100vw"
        alt={hero.imageAlt}
        width={1792}
        height={1008}
        fetchPriority="high"
        className="hero-image"
      />
      <div className="hero-shade" />

      <div className="hero-content">
        <h1>
          <RichText text={hero.title} />
        </h1>
        <p>
          <RichText text={hero.text} />
        </p>
        <a href={hero.button.href} className="button">
          {hero.button.label} <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <div className="hero-note">
          <span /> {hero.note}
        </div>
      </div>

      <div className="hero-bottom">
        <span>{hero.bottomText}</span>
        <a href={hero.bottomLink.href}>
          {hero.bottomLink.label} <ArrowRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
