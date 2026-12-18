import { Sprout } from "lucide-react";

import { company } from "@/content/site";

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${company.brand.name} home`}>
      <Sprout strokeWidth={1.4} aria-hidden="true" />
      <span>
        {company.brand.name}
        <small>{company.brand.tagline}</small>
      </span>
    </a>
  );
}
