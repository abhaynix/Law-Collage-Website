"use client";
import React from 'react';

/* Content is visible without JavaScript or scrolling; entry is a short one-off fade. */
const AnimatedElement = ({ children, className = '' }) => (
  <div className={`fade-in ${className}`}>{children}</div>
);

export default AnimatedElement;
