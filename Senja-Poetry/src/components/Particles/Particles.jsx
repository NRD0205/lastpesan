import React, { useMemo } from 'react';
import './Particles.css';

/**
 * Particles — Floating dust motes, pollen, butterflies, and dragonflies
 * illuminated by golden sunlight.
 */
const Particles = React.memo(function Particles() {
  const dustMotes = useMemo(() => {
    const count = window.innerWidth < 768 ? 20 : 35;
    const result = [];

    for (let i = 0; i < count; i++) {
      result.push({
        id: `dust-${i}`,
        left: `${Math.random() * 100}%`,
        size: 2 + Math.random() * 3,
        delay: `${Math.random() * 15}s`,
        duration: `${8 + Math.random() * 12}s`,
        opacity: 0.3 + Math.random() * 0.6,
      });
    }
    return result;
  }, []);

  const butterflies = useMemo(() => [
    { id: 'b-1', top: '55%', left: '20%', delay: '0s', duration: '18s' },
    { id: 'b-2', top: '65%', left: '70%', delay: '5s', duration: '22s' },
    { id: 'b-3', top: '75%', left: '40%', delay: '10s', duration: '16s' },
  ], []);

  return (
    <div className="particles-container" aria-hidden="true">
      {/* Golden dust motes / pollen */}
      {dustMotes.map((m) => (
        <div
          key={m.id}
          className="dust-mote"
          style={{
            left: m.left,
            bottom: '5vh',
            width: `${m.size}px`,
            height: `${m.size}px`,
            animationDelay: m.delay,
            animationDuration: m.duration,
            '--mote-opacity': m.opacity,
          }}
        />
      ))}

      {/* Butterflies */}
      {butterflies.map((b) => (
        <div
          key={b.id}
          className="butterfly"
          style={{
            top: b.top,
            left: b.left,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        >
          <div className="butterfly__wing butterfly__wing--left" />
          <div className="butterfly__wing butterfly__wing--right" />
        </div>
      ))}
    </div>
  );
});

export default Particles;
