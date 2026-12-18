import { Fragment } from "react";

/** Renders "\n" as a line break and "*text*" as highlighted <em> text. */
export function RichText({ text }: { text: string }) {
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && (
        <>
          {" "}
          <br />
        </>
      )}
      {line.split(/\*(.+?)\*/).map((part, j) => (j % 2 ? <em key={j}>{part}</em> : part))}
    </Fragment>
  ));
}
