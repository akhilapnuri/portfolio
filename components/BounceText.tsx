"use client";

import { motion } from "motion/react";

// Splits text into letters. Each letter springs up when the cursor touches it,
// so sweeping the mouse across the text makes a little wave.
export function BounceText({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((char, i) =>
        char === " " ? (
          <span key={i}> </span>
        ) : (
          <motion.span
            key={i}
            className="inline-block cursor-default"
            whileHover={{ y: -12, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 500, damping: 8 }}
          >
            {char}
          </motion.span>
        )
      )}
    </>
  );
}

// A subtler version for paragraphs: whole words lift a little and brighten,
// so the text stays easy to read.
export function BounceWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <motion.span
            className="inline-block cursor-default transition-colors duration-200 hover:text-text"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </>
  );
}
