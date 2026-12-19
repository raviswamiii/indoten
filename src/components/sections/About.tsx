import { ArrowUpRight } from "lucide-react";

import { RichText } from "@/components/common/RichText";
import { about, sectionIds } from "@/content/site";

export function About() {
  return (
    <section id={sectionIds.about} className="section about-section">
      <h2>
        <RichText text={about.title} />
      </h2>

      <div className="about-copy">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className="text-link" href={about.link.href}>
          {about.link.label} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <ol className="about-steps">
        {about.steps.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <span className="step-icon">
              <Icon size={22} aria-hidden="true" />
            </span>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
