"use client";

import { useEffect, useRef } from "react";

// A soft, dim glow that follows the mouse around the whole page.
// It sits behind the content and never blocks clicks.
// Hidden on touch screens (no cursor to follow).
export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    function onMove(e: PointerEvent) {
      x = e.clientX;
      y = e.clientY;
      // Update at most once per screen refresh
      if (!frame) {
        frame = requestAnimationFrame(() => {
          el!.style.setProperty("--x", `${x}px`);
          el!.style.setProperty("--y", `${y}px`);
          el!.style.opacity = "1";
          frame = 0;
        });
      }
    }

    function onLeave() {
      el!.style.opacity = "0";
    }

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="cursor-spotlight pointer-events-none fixed inset-0 -z-10 opacity-0 transition-opacity duration-500"
    />
  );
}
