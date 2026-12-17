"use client";
import { useEffect, useRef, type Dispatch, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { AppIcon, Glyph } from "./icons";
import type { Action, Win } from "./os";

const BAR = 52;
const clamp = (n: number, lo: number, hi: number) => Math.min(Math.max(n, lo), Math.max(lo, hi));

export default function Window({ win, active, hidden, focusReq, dispatch, onClose, children }: {
  win: Win; active: boolean; hidden: boolean; focusReq: number;
  dispatch: Dispatch<Action>; onClose: () => void; children: ReactNode;
}) {
  const el = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!active || !el.current || el.current.contains(document.activeElement)) return;
    (el.current.querySelector<HTMLElement>("[data-autofocus]") ?? el.current).focus({ preventScroll: true });
  }, [active, focusReq]);

  const bound = (x: number, y: number) => ({
    x: clamp(x, 120 - win.w, innerWidth - 120),
    y: clamp(y, 0, innerHeight - BAR - 44),
  });

  // Dragging writes straight to the element and saves once at the end, so React stays out of the way.
  function drag(e: PointerEvent<HTMLElement>, kind: "move" | "size") {
    if (e.button !== 0 || win.max || (e.target as HTMLElement).closest(".win-buttons")) return;
    const node = el.current!, handle = e.currentTarget, sx = e.clientX, sy = e.clientY;
    const box = node.getBoundingClientRect();
    let next: { x?: number; y?: number; w?: number; h?: number } = {};
    handle.setPointerCapture(e.pointerId);
    const move = (ev: globalThis.PointerEvent) => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (kind === "move") {
        next = bound(win.x + dx, win.y + dy);
        node.style.left = `${next.x}px`; node.style.top = `${next.y}px`;
      } else {
        next = { w: clamp(box.width + dx, 340, innerWidth - box.left), h: clamp(box.height + dy, 240, innerHeight - BAR - box.top) };
        node.style.width = `${next.w}px`; node.style.height = `${next.h}px`;
      }
    };
    const end = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", end);
      handle.removeEventListener("pointercancel", end);
      if (Object.keys(next).length) dispatch({ type: "place", id: win.id, ...next });
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", end);
    handle.addEventListener("pointercancel", end);
  }

  function keys(e: KeyboardEvent) {
    const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key];
    if (!d || win.max) return;
    e.preventDefault();
    dispatch(e.shiftKey
      ? { type: "place", id: win.id, w: clamp(win.w + d[0], 340, innerWidth - win.x), h: clamp(win.h + d[1], 240, innerHeight - BAR - win.y) }
      : { type: "place", id: win.id, ...bound(win.x + d[0], win.y + d[1]) });
  }

  return (
    <section
      ref={el} id={`win-${win.id}`} className="window" role="dialog" aria-labelledby={`title-${win.id}`} tabIndex={-1}
      data-active={active} data-max={win.max} hidden={win.min} inert={hidden}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      onPointerDownCapture={() => { if (!active) dispatch({ type: "focus", id: win.id }); }}
    >
      <header className="titlebar" onPointerDown={(e) => drag(e, "move")} onDoubleClick={(e) => { if (!(e.target as HTMLElement).closest("button")) dispatch({ type: "max", id: win.id }); }}>
        <button className="win-back" onClick={onClose} aria-label="Back to home screen"><Glyph name="back" /></button>
        <button className="win-grip" onKeyDown={keys} aria-label={`Move ${win.title}: arrow keys move, Shift and arrow keys resize`}><AppIcon name={win.app} size={24} /></button>
        <h2 id={`title-${win.id}`}>{win.title}</h2>
        <div className="win-buttons">
          <button onClick={() => dispatch({ type: "min", id: win.id })} aria-label={`Minimise ${win.title}`}><Glyph name="min" size={16} /></button>
          <button onClick={() => dispatch({ type: "max", id: win.id })} aria-label={`${win.max ? "Restore" : "Maximise"} ${win.title}`}><Glyph name={win.max ? "restore" : "max"} size={16} /></button>
          <button className="win-close" onClick={onClose} aria-label={`Close ${win.title}`}><Glyph name="close" size={16} /></button>
        </div>
      </header>
      <div className="win-body">{children}</div>
      <div className="win-resize" onPointerDown={(e) => drag(e, "size")} aria-hidden="true" />
    </section>
  );
}
