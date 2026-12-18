import { RichText } from "@/components/common/RichText";
import { sectionIds, why } from "@/content/site";

export function WhyIndoten() {
  return (
    <section id={sectionIds.why} className="why-section">
      <div className="section why-inner">
        <div>
          <h2>
            <RichText text={why.title} />
          </h2>
          <p>{why.text}</p>
        </div>

        <div className="values">
          {why.values.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
