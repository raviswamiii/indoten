import { Sprout } from "lucide-react";

import { company } from "@/content/site";

export function Brand() {
  return (
    <a className="brand" href="#top">
      <Sprout strokeWidth={1.4} aria-hidden="true" />
      <span>
        {company.brand.name}
        <small>{company.brand.tagline}</small>
      </span>
    </a>
  );
}
