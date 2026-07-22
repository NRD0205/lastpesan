import React from 'react';
import './Sun.css';

/**
 * Sun — Scroll-driven sun descent following the visual story of the poem.
 * Beginning (scroll 0.0): Sun high in the sky (38% bottom), golden glow.
 * Middle (scroll 0.5): Sun approaching horizon (22% bottom), soft orange glow.
 * Ending (scroll 1.0): Sun resting on the horizon (11% bottom), deep gentle amber.
 */
const Sun = React.memo(function Sun({ scrollProgress = 0 }) {
  // Calculate dynamic bottom position based on scroll (38% -> 11%)
  const bottomPercent = 38 - scrollProgress * 27;

  // Scale: sun expands slightly as it reaches horizon
  const scale = 1 + scrollProgress * 0.2;

  // Brightness & warmth shifts
  const filterBrightness = 1.1 - scrollProgress * 0.3;

  return (
    <div
      className="sun-container"
      style={{
        bottom: `${bottomPercent}%`,
        transform: `translateX(-50%) scale(${scale})`,
        filter: `brightness(${filterBrightness})`,
      }}
      aria-hidden="true"
    >
      {/* Outermost ambient glow */}
      <div
        className="sun-glow sun-glow--ambient"
        style={{ opacity: 1 - scrollProgress * 0.2 }}
      />
      {/* Mid glow ring */}
      <div className="sun-glow sun-glow--mid" />
      {/* Inner halo */}
      <div className="sun-glow sun-glow--inner" />

      {/* Rotating sun rays (fades as sun sets) */}
      <div
        className="sun-rays"
        style={{ opacity: Math.max(1 - scrollProgress * 1.5, 0.1) }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="sun-ray"
            style={{ transform: `rotate(${i * 30}deg)` }}
          />
        ))}
      </div>

      {/* Sun surface core */}
      <div className="sun-surface" />

      {/* Subtle lens flares */}
      <div
        className="sun-flare sun-flare--1"
        style={{ opacity: 1 - scrollProgress * 0.8 }}
      />
      <div
        className="sun-flare sun-flare--2"
        style={{ opacity: 1 - scrollProgress * 0.8 }}
      />
    </div>
  );
});

export default Sun;
