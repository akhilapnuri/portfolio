"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { BounceText } from "./BounceText";

// Types the text out once, letter by letter, then stops.
// The typed letters bounce on hover too.
export function TypeOnce({
  text,
  speed = 120,
  startDelay = 400,
}: {
  text: string;
  speed?: number;
  startDelay?: number;
}) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    // With "Reduce motion" on, show the whole word at once instead of typing.
    // (Done here, not during render, so the server and browser start out identical.)
    const timer = setTimeout(
      () => setCount((c) => (reduce ? text.length : c + 1)),
      reduce ? 0 : count === 0 ? startDelay : speed
    );
    return () => clearTimeout(timer);
  }, [count, text, speed, startDelay, reduce]);

  return <BounceText text={text.slice(0, count)} />;
}
