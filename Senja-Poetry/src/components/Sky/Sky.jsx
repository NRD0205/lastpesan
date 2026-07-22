import React from 'react';
import './Sky.css';

/**
 * Sky — Dynamic scroll-driven sunset sky gradient.
 * Story progression:
 * 0.0 (Beginning) -> Golden hour sky (soft blue & warm gold)
 * 0.5 (Middle)    -> Warm sunset (rich orange & soft pink)
 * 1.0 (Ending)    -> Deep twilight horizon (lavender, crimson, and resting gold)
 */
const Sky = React.memo(function Sky({ scrollProgress = 0 }) {
  // Compute sky layer opacity shifts based on scroll progress
  const goldenHourOpacity = Math.max(1 - scrollProgress * 1.8, 0);
  const midSunsetOpacity = Math.max(1 - Math.abs(scrollProgress - 0.5) * 2, 0);
  const deepSunsetOpacity = Math.min(scrollProgress * 1.8, 1);

  return (
    <div className="sky" aria-hidden="true">
      {/* Sky Gradient 1: Golden Hour */}
      <div
        className="sky__layer sky__layer--golden"
        style={{ opacity: goldenHourOpacity }}
      />

      {/* Sky Gradient 2: Mid Sunset */}
      <div
        className="sky__layer sky__layer--mid"
        style={{ opacity: midSunsetOpacity }}
      />

      {/* Sky Gradient 3: Deep Sunset / Twilight */}
      <div
        className="sky__layer sky__layer--deep"
        style={{ opacity: deepSunsetOpacity }}
      />

      {/* Atmospheric horizon haze */}
      <div
        className="sky__haze"
        style={{
          opacity: 0.6 + scrollProgress * 0.3,
        }}
      />

      {/* Warm sunwash glow */}
      <div
        className="sky__sunwash"
        style={{
          transform: `translateX(-50%) translateY(${scrollProgress * 80}px) scale(${1 + scrollProgress * 0.15})`,
          opacity: 1 - scrollProgress * 0.3,
        }}
      />
    </div>
  );
});

export default Sky;
