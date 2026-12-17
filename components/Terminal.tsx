"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { complete, run } from "./commands";
import { useOS } from "./os";

const promptFor = (cwd: string) => `zaid@zaidos:~${cwd ? "/" + cwd.replace(/\/$/, "") : ""}$`;

function Text({ children }: { children: string }) {
  return children.split(/(https?:\/\/\S+)/).map((part, i) =>
    i % 2 ? <a key={i} href={part} target="_blank" rel="noreferrer">{part}</a> : part);
}

export default function Terminal({ onClose }: { onClose?: () => void }) {
  const os = useOS();
  const { lines, history, cwd } = os.term;
  const [value, setValue] = useState("");
  const [at, setAt] = useState<number | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => { scroller.current?.scrollTo(0, scroller.current.scrollHeight); }, [lines]);

  function submit() {
    const r = run(value, os, onClose);
    const prompt = promptFor(cwd);
    os.setTerm((t) => ({
      cwd: r.cwd ?? t.cwd,
      history: value.trim() ? [...t.history, value.trim()] : t.history,
      lines: r.clear ? [] : [...t.lines, { kind: "in" as const, text: value, prompt }, ...r.out.map((text) => ({ kind: "out" as const, text }))].slice(-400),
    }));
    setValue("");
    setAt(null);
  }

  function keys(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "Tab" && !e.shiftKey) {
      // Only take Tab when it completes something, so keyboard users can still leave.
      const next = complete(value, cwd);
      if (next) { e.preventDefault(); setValue(next); }
    } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (!history.length) return;
      e.preventDefault();
      const i = e.key === "ArrowUp" ? Math.max((at ?? history.length) - 1, 0) : (at ?? history.length) + 1;
      if (i >= history.length) { setAt(null); setValue(""); } else { setAt(i); setValue(history[i]); }
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      os.setTerm((t) => ({ ...t, lines: [] }));
    }
  }

  return (
    <div className="term" ref={scroller} onClick={() => { if (!getSelection()?.toString()) input.current?.focus(); }}>
      <div role="log" aria-label="Terminal output">
        {lines.map((l, i) => (
          <div key={i} className={`term-${l.kind}`}>
            {l.prompt && <span className="term-prompt">{l.prompt} </span>}
            <Text>{l.text || " "}</Text>
          </div>
        ))}
      </div>
      <div className="term-line">
        <span className="term-prompt" aria-hidden="true">{promptFor(cwd)}</span>
        <input
          ref={input} data-autofocus value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={keys}
          aria-label="Type a command" autoCapitalize="none" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="go"
        />
      </div>
    </div>
  );
}
