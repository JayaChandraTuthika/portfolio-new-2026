"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A client-side *simulated* terminal. Commands are looked up in a static map —
 * nothing is ever executed, sent to a server or evaluated.
 */

export interface TerminalData {
  name: string;
  role: string;
  company: string;
  stack: string[];
  mission: string;
  experience: string[];
  projects: string[];
  education: string[];
  email: string;
  links: string[];
  hobbies: string[];
  languages: string[];
  location: string;
}

type Line = { kind: "input" | "output" | "error" | "muted"; text: string };

function buildCommands(d: TerminalData): Record<string, { help: string; run: () => string[] }> {
  return {
    help: { help: "list available commands", run: () => [] },
    whoami: { help: "who is this?", run: () => [`${d.name} — ${d.role}`] },
    role: { help: "current position", run: () => [`${d.role} @ ${d.company}`] },
    expertise: { help: "core stack", run: () => [d.stack.join(" | ")] },
    mission: { help: "what I'm here to do", run: () => [d.mission] },
    experience: { help: "work history", run: () => d.experience },
    projects: { help: "selected work", run: () => d.projects },
    education: { help: "education & training", run: () => d.education },
    contact: { help: "get in touch", run: () => [`email   ${d.email}`, ...d.links] },
    location: { help: "where I'm based", run: () => [d.location] },
    hobbies: { help: "away from the keyboard", run: () => [d.hobbies.join(" · ")] },
    languages: { help: "languages I speak", run: () => [d.languages.join(" · ")] },
    date: { help: "print the date", run: () => [new Date().toDateString()] },
    clear: { help: "clear the screen", run: () => [] },
  };
}

const PROMPT = "guest@portfolio:~$";

export function Terminal({ data, className }: { data: TerminalData; className?: string }) {
  const commands = useMemo(() => buildCommands(data), [data]);
  const [lines, setLines] = useState<Line[]>([
    { kind: "muted", text: "Simulated shell — nothing here runs on a real machine." },
    { kind: "muted", text: "Type `help` to see what you can ask. Try `whoami`." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function execute(raw: string) {
    const input = raw.trim().slice(0, 80);
    if (!input) return;
    const [name] = input.toLowerCase().split(/\s+/);
    setHistory((h) => [input, ...h].slice(0, 30));
    setCursor(-1);

    if (name === "clear") {
      setLines([]);
      return;
    }

    let out: Line[];
    if (name === "help") {
      out = Object.entries(commands).map(([k, v]) => ({ kind: "output", text: `${k.padEnd(11)} ${v.help}` }));
    } else if (name === "sudo" || input.startsWith("rm ")) {
      out = [{ kind: "error", text: "permission denied: this terminal is a simulation (nice try though)." }];
    } else if (commands[name]) {
      out = commands[name].run().map((text) => ({ kind: "output", text }));
    } else {
      out = [{ kind: "error", text: `command not found: ${name} — type 'help'` }];
    }
    setLines((l) => [...l, { kind: "input" as const, text: input }, ...out].slice(-80));
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      execute(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      if (history[next] !== undefined) {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab") {
      const match = Object.keys(commands).find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  const quick = ["whoami", "expertise", "mission", "projects", "contact"];

  return (
    <div
      className={cn(
        "flex h-full min-h-[20rem] flex-col overflow-hidden rounded-2xl border border-border-strong bg-[#0b0f19] font-mono text-[0.8rem] text-slate-300 shadow-card",
        className,
      )}
      onClick={() => inputRef.current?.focus({ preventScroll: true })}
    >
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[0.7rem] text-slate-400">zsh — simulated</span>
      </div>
      <div
        ref={scrollRef}
        className="flex-1 space-y-1 overflow-y-auto overscroll-contain px-4 py-3"
        data-lenis-prevent
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((l, i) => (
          <div key={i} className="leading-relaxed break-words whitespace-pre-wrap">
            {l.kind === "input" ? (
              <>
                <span className="text-emerald-400">{PROMPT}</span>{" "}
                <span className="text-slate-100">{l.text}</span>
              </>
            ) : (
              <span
                className={cn(
                  l.kind === "error" && "text-rose-400",
                  l.kind === "muted" && "text-slate-400",
                  l.kind === "output" && "text-cyan-200",
                )}
              >
                {l.text}
              </span>
            )}
          </div>
        ))}
        <div className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 text-emerald-400">
            {PROMPT}
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={80}
            className="min-w-0 flex-1 bg-transparent text-slate-100 caret-cyan-300 outline-none"
            aria-label="Terminal command"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 border-t border-white/5 px-3 py-2.5">
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(q);
            }}
            className="rounded-md border border-white/10 px-2 py-1 text-[0.7rem] text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
