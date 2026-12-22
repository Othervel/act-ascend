import { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

const DOLLAR = "\u0000";

/** Renders text with $inline$ and $$display$$ LaTeX segments. Write \$ for a literal dollar sign, e.g. \$4.50, and *word* for italics. */
export function MathText({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => {
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br/>").replace(/\*([A-Za-z][^*]*)\*/g, "<em>$1</em>").replaceAll(DOLLAR, "$");
    return text
      .replace(/\\\$/g, DOLLAR)
      .split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)
      .map((part) => {
        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4)
          return katex.renderToString(part.slice(2, -2), { displayMode: true, throwOnError: false });
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2)
          return katex.renderToString(part.slice(1, -1), { throwOnError: false });
        return esc(part);
      })
      .join("");
  }, [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
