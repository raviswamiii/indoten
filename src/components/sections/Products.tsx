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
        {products.items.map((item, i) => (
          <a className="product-card" key={item.name} href={contactLink.href}>
            <div
              className="product-photo"
              style={{
                backgroundImage: `url(${products.image})`,
                backgroundPosition: item.imagePosition,
              }}
              role="img"
              aria-label={`${item.name} in rustic bowls`}
            >
              <span>
                {String(i + 1).padStart(2, "0")} / {products.collectionLabel}
              </span>
            </div>
            <div className="product-title">
              <h3>{item.name}</h3>
              <ArrowUpRight size={23} aria-hidden="true" />
            </div>
            <p>{item.description}</p>
          </a>
        ))}
      </div>

      <p className="product-footnote">
        {products.footnote.text} <span>{products.footnote.highlight}</span>
      </p>
    </section>
  );
}
