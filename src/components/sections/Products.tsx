import { ArrowUpRight } from "lucide-react";

import { RichText } from "@/components/common/RichText";
import { contactLink, products, sectionIds } from "@/content/site";

export function Products() {
  return (
    <section id={sectionIds.products} className="section products-section">
      <div className="section-heading">
        <h2>
          <RichText text={products.title} />
        </h2>
        <p>
          <RichText text={products.text} />
        </p>
      </div>

      <div className="product-grid">
        {products.items.map((item) => (
          <a className="product-card" key={item.name} href={contactLink.href}>
            <div className="product-photo">
              <img
                src={item.image}
                srcSet={item.imageSrcSet}
                sizes="(max-width: 760px) 100vw, 400px"
                alt={item.imageAlt}
                width={720}
                height={720}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="product-title">
              <h3>{item.name}</h3>
              <ArrowUpRight size={23} aria-hidden="true" />
            </div>
            <p>{item.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
