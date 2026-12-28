/** LaTeX and symbols as a person would read them aloud. */
export function speakable(text: string): string {
  const inner = "\\{((?:[^{}]|\\{[^{}]*\\})*)\\}";
  const math = (s: string) => {
    for (let k = 0; k < 4; k++) {
      s = s
        .replace(new RegExp(`\\\\[dt]?frac${inner}${inner}`, "g"), " $1 over $2 ")
        .replace(new RegExp(`\\\\sqrt\\[3\\]${inner}`, "g"), " the cube root of $1 ")
        .replace(new RegExp(`\\\\sqrt${inner}`, "g"), " the square root of $1 ")
        .replace(new RegExp(`\\\\(?:text|mathrm|overline|mathbf)${inner}`, "g"), " $1 ")
        .replace(/\^\{?\\circ\}?/g, " degrees ")
        .replace(/\^(?:\{2\}|2)/g, " squared ")
        .replace(/\^(?:\{3\}|3)/g, " cubed ")
        .replace(new RegExp(`\\^${inner}`, "g"), " to the power of $1 ")
        .replace(/\^(\w)/g, " to the power of $1 ")
        .replace(new RegExp(`_${inner}`, "g"), " sub $1 ")
        .replace(/_(\w)/g, " sub $1 ");
    }
    return s
      .replace(/\\(leq|le)\b|≤/g, " is less than or equal to ").replace(/\\(geq|ge)\b|≥/g, " is greater than or equal to ").replace(/\\(neq|ne)\b|≠/g, " is not equal to ")
      .replace(/</g, " is less than ").replace(/>/g, " is greater than ").replace(/=/g, " equals ").replace(/\\(times|cdot)\b/g, " times ").replace(/\\div\b/g, " divided by ").replace(/\\pm\b/g, " plus or minus ")
      .replace(/\\angle\b/g, " angle ").replace(/\\triangle\b/g, " triangle ").replace(/\+/g, " plus ").replace(/[-−]/g, " minus ").replace(/\//g, " over ").replace(/\\%/g, " percent ").replace(/\\([a-zA-Z]+)/g, " $1 ");
  };
  return text
    .replace(/^\[\d+\]\s*/, "")
    .replace(/\\\$/g, " dollars ")
    .split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)
    .map((part, k) => (k % 2 ? math(part.replace(/^\$+|\$+$/g, "")) : part.replace(/×/g, " times ").replace(/−/g, " minus ").replace(/²/g, " squared ")))
    .join(" ")
    .replace(/[{}\\*]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
