"use client";

import React from "react";
import { useInView } from "react-intersection-observer";

const AnimatedElement = ({ children, className = "", delay = 0 }) => {
  const { ref, inView } = useInView({
    threshold: 0.08,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${Math.min(delay, 160)}ms` } : undefined}
      className={`transition-[opacity,transform] duration-enter ease-ui-out motion-reduce:transition-opacity motion-reduce:transform-none ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default AnimatedElement;
