import React from 'react';
import './Mascot.css';

/**
 * Plays a mascot's frame strip (see mascots.js) in the DOM. A CSS animation
 * does the stepping, and holds the first frame under reduced motion. The caller
 * sets the height through `className`; the width follows the frame's shape.
 */
const Mascot = ({ strip, className = '' }) => (
  <div
    className={`mascot ${className}`}
    aria-hidden="true"
    style={{
      aspectRatio: `${strip.width} / ${strip.height}`,
      backgroundImage: `url(${strip.src})`,
      backgroundSize: `${strip.frames * 100}% 100%`,
      animationDuration: `${strip.frames * strip.frameMs}ms`,
      animationTimingFunction: `steps(${strip.frames}, jump-none)`,
    }}
  />
);

export default Mascot;
