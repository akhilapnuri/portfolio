"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Turns a transparent PNG into a portrait made of dots in the accent color.
// Brighter parts of the photo get bigger dots. On load the dots fly in from
// random spots; the cursor pushes nearby dots away and they spring back.

type Dot = {
  x: number; y: number;   // where the dot is now
  tx: number; ty: number; // where it belongs in the portrait
  vx: number; vy: number; // velocity
  r: number;              // radius
  a: number;              // opacity
  delay: number;          // ms before it starts flying in
};

const REPEL_RADIUS = 70; // how close the cursor has to be to push a dot
const REPEL_FORCE = 6;   // how hard it pushes
const SPRING = 0.06;     // how strongly dots pull back to their spot
const FRICTION = 0.82;   // lower = settles faster, higher = more wobble

export function DotPortrait({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    let dots: Dot[] = [];
    let size = 0;
    let start = 0;
    let raf = 0;
    let running = false;
    const mouse = { x: -9999, y: -9999, active: false };
    const color =
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() ||
      "#fde68a";

    const img = new Image();
    img.src = src;

    // Read the photo's pixels and create one dot per grid cell
    function build() {
      const width = wrap!.clientWidth;
      if (!width || !img.complete) return;
      size = width;

      const dpr = window.devicePixelRatio || 1;
      canvas!.width = size * dpr;
      canvas!.height = size * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = off.height = size;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.drawImage(img, 0, 0, size, size);
      const px = o.getImageData(0, 0, size, size).data;

      const lum = (i: number) =>
        (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;

      // Contrast stretch: find the darkest and brightest parts of the subject
      // (ignoring the extreme 2%) and spread them over the full dot-size range,
      // so facial features stand out.
      const levels: number[] = [];
      for (let i = 0; i < px.length; i += 16) {
        if (px[i + 3] >= 128) levels.push(lum(i));
      }
      levels.sort((a, b) => a - b);
      const low = levels[Math.floor(levels.length * 0.02)] ?? 0;
      const high = levels[Math.floor(levels.length * 0.98)] ?? 1;
      const range = Math.max(high - low, 0.01);

      const gap = size < 300 ? 4 : 5;
      dots = [];
      for (let y = gap / 2; y < size; y += gap) {
        for (let x = gap / 2; x < size; x += gap) {
          const i = (Math.floor(y) * size + Math.floor(x)) * 4;
          if (px[i + 3] < 128) continue; // transparent = background, skip

          const brightness = Math.min(1, Math.max(0, (lum(i) - low) / range));
          // Dark areas (like hair) keep a minimum size so their shape still shows
          const sizeFactor = 0.2 + 0.8 * brightness;

          dots.push({
            tx: x,
            ty: y,
            x: reduce ? x : x + (Math.random() - 0.5) * size,
            y: reduce ? y : y + (Math.random() - 0.5) * size,
            vx: 0,
            vy: 0,
            r: (gap / 2) * sizeFactor,
            a: 0.3 + 0.7 * brightness,
            delay: reduce ? 0 : Math.random() * 400,
          });
        }
      }
      start = performance.now();
      kick();
    }

    function frame(now: number) {
      const elapsed = now - start;
      let moving = false;

      ctx!.clearRect(0, 0, size, size);
      ctx!.fillStyle = color;

      for (const d of dots) {
        if (!reduce && elapsed > d.delay) {
          if (mouse.active) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const dist2 = dx * dx + dy * dy;
            if (dist2 < REPEL_RADIUS * REPEL_RADIUS && dist2 > 0.01) {
              const dist = Math.sqrt(dist2);
              const force = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
              d.vx += (dx / dist) * force;
              d.vy += (dy / dist) * force;
            }
          }
          d.vx = (d.vx + (d.tx - d.x) * SPRING) * FRICTION;
          d.vy = (d.vy + (d.ty - d.y) * SPRING) * FRICTION;
          d.x += d.vx;
          d.y += d.vy;
        }

        if (
          Math.abs(d.vx) + Math.abs(d.vy) > 0.02 ||
          Math.abs(d.tx - d.x) + Math.abs(d.ty - d.y) > 0.1
        ) {
          moving = true;
        }

        const fadeIn = reduce ? 1 : Math.min(1, Math.max(0, (elapsed - d.delay) / 600));
        ctx!.globalAlpha = d.a * fadeIn;
        ctx!.beginPath();
        ctx!.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      // Keep animating only while something is moving (saves battery)
      if (moving || mouse.active || elapsed < 1200) {
        raf = requestAnimationFrame(frame);
      } else {
        running = false;
      }
    }

    function kick() {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      kick();
    }

    function onLeave() {
      mouse.active = false;
      mouse.x = mouse.y = -9999;
      kick();
    }

    img.onload = build;
    if (img.complete) build();

    // Rebuild when the portrait changes size (e.g. rotating a phone)
    let lastWidth = 0;
    const observer = new ResizeObserver(() => {
      if (wrap.clientWidth !== lastWidth) {
        lastWidth = wrap.clientWidth;
        build();
      }
    });
    observer.observe(wrap);

    if (!reduce) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [src, reduce]);

  return (
    <div ref={wrapRef} className="aspect-square w-64 shrink-0 sm:w-80 md:w-[380px]">
      <canvas ref={canvasRef} role="img" aria-label={alt} className="size-full" />
    </div>
  );
}
