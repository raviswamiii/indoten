import { ArrowUpRight, MapPin } from "lucide-react";

import { RichText } from "@/components/common/RichText";
import { company, contact, sectionIds } from "@/content/site";

export function Contact() {
  return (
    <section id={sectionIds.contact} className="section contact-section">
      <div>
        <h2>
          <RichText text={contact.title} />
        </h2>
        <p>
          <RichText text={contact.text} />
        </p>
      </div>

      <div className="contact-card">
        <h3>{company.name}</h3>
        <p className="address">
          <MapPin size={20} aria-hidden="true" />
          <span>
            <RichText text={company.address.join("\n")} />
          </span>
        </p>
        <div className="director">
          <span>{contact.directorLabel}</span>
          <strong>{company.director}</strong>
        </div>
        <a href={company.mapsUrl} target="_blank" rel="noreferrer" className="text-link">
          {contact.mapLinkLabel} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
