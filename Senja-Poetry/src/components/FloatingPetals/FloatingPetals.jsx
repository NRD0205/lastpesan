import React, { useMemo } from 'react';
import './FloatingPetals.css';

/**
 * FloatingPetals — Delicate flower petals drifting through warm sunset air.
 */
const FloatingPetals = React.memo(function FloatingPetals() {
  const petals = useMemo(() => {
    const count = window.innerWidth < 768 ? 8 : 14;
    const colors = [
      'rgba(255, 215, 120, 0.7)', // warm golden
      'rgba(244, 160, 181, 0.6)', // pink
      'rgba(255, 180, 100, 0.65)', // orange
      'rgba(235, 130, 150, 0.55)', // rose
      'rgba(250, 240, 220, 0.6)', // cream white
    ];
    const result = [];

    for (let i = 0; i < count; i++) {
      result.push({
        id: i,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 7 + Math.random() * 9,
        delay: `${Math.random() * 20}s`,
        duration: `${14 + Math.random() * 14}s`,
        driftX: `${-120 + Math.random() * 240}px`,
        rotateEnd: `${360 + Math.random() * 540}deg`,
      });
    }
    return result;
  }, []);

  return (
    <div className="floating-petals-container" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="floating-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.5}px`,
            background: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift-x': p.driftX,
            '--rotate-end': p.rotateEnd,
          }}
        />
      ))}
    </div>
  );
});

export default FloatingPetals;
