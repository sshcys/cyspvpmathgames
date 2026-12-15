import { Fragment, type ReactNode } from "react";

const SUP_TO_BASE: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁺": "+",
  "⁻": "−",
  "ᵃ": "a",
  "ᵐ": "m",
  "ⁿ": "n",
};

function topSlash(text: string) {
  let depth = 0;
  let found = -1;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "(" || c === "（") depth++;
    else if (c === ")" || c === "）") depth = Math.max(0, depth - 1);
    else if (c === "/" && depth === 0) {
      if (found !== -1) return -1;
      found = i;
    }
  }
  return found;
}

function stripParen(text: string) {
  if (text.length < 2 || text[0] !== "(" || text[text.length - 1] !== ")") return text;
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "(") depth++;
    else if (text[i] === ")") depth--;
    if (depth === 0 && i < text.length - 1) return text;
  }
  return text.slice(1, -1);
}

function withSuperscripts(text: string, keyBase: number): ReactNode[] {
  const nodes: ReactNode[] = [];
  let plain = "";
  let sup = "";
  const flushPlain = () => {
    if (!plain) return;
    nodes.push(plain);
    plain = "";
  };
  const flushSup = () => {
    if (!sup) return;
    nodes.push(<sup key={`${keyBase}-s-${nodes.length}`}>{sup}</sup>);
    sup = "";
  };
  for (const ch of text) {
    if (ch in SUP_TO_BASE) {
      flushPlain();
      sup += SUP_TO_BASE[ch] ?? ch;
    } else {
      flushSup();
      plain += ch;
    }
  }
  flushPlain();
  flushSup();
  return nodes;
}

function renderInline(text: string, keyBase: number): ReactNode[] {
  const re = /\(([^()]+)\/([^()]+)\)/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let n = 0;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(...withSuperscripts(text.slice(last, match.index), keyBase + n));
    nodes.push(
      <span className="frac" key={`${keyBase}-f-${n}`}>
        <span className="frac-n">{withSuperscripts(match[1] ?? "", keyBase + 20 + n)}</span>
        <span className="frac-bar" />
        <span className="frac-d">{withSuperscripts(match[2] ?? "", keyBase + 40 + n)}</span>
      </span>,
    );
    last = match.index + match[0].length;
    n++;
  }
  if (last < text.length) nodes.push(...withSuperscripts(text.slice(last), keyBase + 80));
  return nodes;
}

function renderMath(text: string, keyBase: number): ReactNode {
  const slash = topSlash(text);
  if (slash > 0 && slash < text.length - 1) {
    return (
      <span className="frac" key={keyBase}>
        <span className="frac-n">{renderMath(stripParen(text.slice(0, slash)), keyBase + 1)}</span>
        <span className="frac-bar" />
        <span className="frac-d">{renderMath(stripParen(text.slice(slash + 1)), keyBase + 2)}</span>
      </span>
    );
  }
  return <Fragment key={keyBase}>{renderInline(text, keyBase)}</Fragment>;
}

export function MathExpr({ text, className }: { text: string; className?: string }) {
  return <span className={className ? `math ${className}` : "math"}>{renderMath(text, 1)}</span>;
}
