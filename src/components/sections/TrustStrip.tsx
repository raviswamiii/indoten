import { Fragment } from "react";

import { trustPoints } from "@/content/site";

export function TrustStrip() {
  return (
    <div className="trust-strip">
      {trustPoints.map(({ icon: Icon, text }, i) => (
        <Fragment key={text}>
          {i > 0 && <i />}
          <span>
            <Icon aria-hidden="true" /> {text}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
