import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";
import PanelShell from "./PanelShell";
import { C_SECTIONS } from "@/lib/cCode";

const TOKEN = /(\b(?:int|void|char|for|while|if|else|return|typedef|struct|const|sizeof|do|switch|case|break|printf|scanf|strcmp|strcpy)\b|"(?:[^"\\]|\\.)*"|\/\/.*$|\/\*.*?\*\/|\b\d+\b)/g;
const KEYWORDS = /^(int|void|char|for|while|if|else|return|typedef|struct|const|sizeof|do|switch|case|break|printf|scanf|strcmp|strcpy)$/;

function HighlightedLine({ line }) {
  const parts = line.split(TOKEN);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        let className = "text-slate-300";
        if (KEYWORDS.test(part)) className = "text-cyan-300";
        else if (part.startsWith('"')) className = "text-amber-200/90";
        else if (part.startsWith("//") || part.startsWith("/*")) className = "text-slate-600";
        else if (/^\d+$/.test(part)) className = "text-violet-300";
        return (
          <span key={index} className={className}>
            {part}
          </span>
        );
      })}
    </>
  );
}

export default function CodePanel() {
  const [active, setActive] = useState(C_SECTIONS[0].id);
  const [copied, setCopied] = useState(false);
  const section = C_SECTIONS.find((item) => item.id === active) ?? C_SECTIONS[0];
  const lines = section.code.split("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(section.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PanelShell
      icon={Code2}
      title="C Implementation"
      subtitle="The data structures assignment behind the simulator: matrix graph, BFS and reachability."
    >
      <div className="flex flex-wrap gap-1">
        {C_SECTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(item.id)}
            className={`rounded-md border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] transition ${
              active === item.id
                ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-200"
                : "border-white/10 text-slate-500 hover:text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#040a16]">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-500">
            graph.c · {section.label}
          </span>
          <button
            type="button"
            onClick={copy}
            className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500 transition hover:text-cyan-300"
          >
            {copied ? <Check size={11} /> : <Copy size={11} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="hud-scroll max-h-[46vh] overflow-auto px-3 py-2.5 font-mono text-[10.5px] leading-[1.55]">
          <code>
            {lines.map((line, index) => (
              <div key={index} className="flex gap-3">
                <span className="w-5 shrink-0 select-none text-right text-slate-700">
                  {index + 1}
                </span>
                <span className="whitespace-pre">
                  <HighlightedLine line={line} />
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      <p className="text-[11px] leading-relaxed text-slate-500">
        The C program uses the same rules as the simulator: an undirected adjacency matrix, a
        queue-based BFS that marks cities when they are enqueued, and a parent array to rebuild the
        road path between two cities.
      </p>
    </PanelShell>
  );
}