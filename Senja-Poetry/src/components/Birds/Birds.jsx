import React, { useMemo } from 'react';
import './Birds.css';

/**
 * Birds — Animated flock of birds returning home in the sunset sky.
 * Story progression:
 * As user scrolls, birds gradually fly further toward the horizon and fade out,
 * creating a peaceful, quiet atmosphere.
 */
const Birds = React.memo(function Birds({ scrollProgress = 0 }) {
  const flock1 = useMemo(() => [
    { id: 'b1-1', offsetX: 0, offsetY: 0, delay: '0s', scale: 1 },
    { id: 'b1-2', offsetX: -25, offsetY: 15, delay: '0.15s', scale: 0.9 },
    { id: 'b1-3', offsetX: 25, offsetY: 18, delay: '0.1s', scale: 0.9 },
    { id: 'b1-4', offsetX: -50, offsetY: 32, delay: '0.3s', scale: 0.8 },
    { id: 'b1-5', offsetX: 50, offsetY: 35, delay: '0.25s', scale: 0.8 },
  ], []);

  // Fades out as user reaches lower half of page
  const flockOpacity = Math.max(1 - scrollProgress * 1.5, 0);
  const flockScale = Math.max(1 - scrollProgress * 0.4, 0.5);

  return (
    <div
      className="birds-container"
      style={{
        opacity: flockOpacity,
        transform: `scale(${flockScale}) translateY(${scrollProgress * 60}px)`,
        transition: 'opacity 0.5s ease-out, transform 0.5s ease-out',
      }}
      aria-hidden="true"
    >
      <div className="bird-flock bird-flock--1">
        {flock1.map((bird) => (
          <div
            key={bird.id}
            className="bird"
            style={{
              transform: `translate(${bird.offsetX}px, ${bird.offsetY}px) scale(${bird.scale})`,
            }}
          >
            <div className="bird__wing bird__wing--left" style={{ animationDelay: bird.delay }} />
            <div className="bird__wing bird__wing--right" style={{ animationDelay: bird.delay }} />
          </div>
        ))}
      </div>
    </div>
  );
});

export default Birds;
