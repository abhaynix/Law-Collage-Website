"use client";

import { MotionConfig } from "framer-motion";

/** Framer Motion follows the visitor's reduced-motion setting and the house timing. */
export default function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </MotionConfig>
  );
}
