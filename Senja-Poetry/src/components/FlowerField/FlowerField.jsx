import React, { useMemo } from 'react';
import './FlowerField.css';

/**
 * FlowerField — Meadow of flowers and grass.
 * Wind sway duration calms down as user scrolls, reflecting the quiet ending of the story.
 */
const FlowerField = React.memo(function FlowerField({ scrollProgress = 0 }) {
  const grassBlades = useMemo(() => {
    const count = window.innerWidth < 768 ? 70 : 120;
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push({
        id: `g-${i}`,
        left: `${(i / count) * 100}%`,
        height: 30 + Math.random() * 45,
        delay: `${Math.random() * 3}s`,
        duration: `${3.5 + Math.random() * 2}s`,
        skew: -5 + Math.random() * 10,
      });
    }
    return result;
  }, []);

  const flowers = useMemo(() => {
    const count = window.innerWidth < 768 ? 24 : 42;
    const colors = [
      'var(--flower-white)',
      'var(--flower-pink)',
      'var(--flower-yellow)',
      'var(--flower-lavender)',
      'var(--flower-blue)',
      'var(--flower-cosmos)',
    ];
    const types = ['daisy', 'cosmos', 'wildflower', 'lavender', 'bluebell'];
    const result = [];

    for (let i = 0; i < count; i++) {
      result.push({
        id: `f-${i}`,
        left: `${1 + Math.random() * 98}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: types[Math.floor(Math.random() * types.length)],
        stemHeight: 40 + Math.random() * 55,
        size: 10 + Math.random() * 12,
        delay: `${Math.random() * 4}s`,
        duration: `${4 + Math.random() * 3}s`,
      });
    }
    return result;
  }, []);

  // Calm breeze factor: sway amplitude decreases slightly toward the end
  const breezeAmplitude = 1 - scrollProgress * 0.35;

  return (
    <div
      className="flower-field"
      style={{ '--breeze-amp': breezeAmplitude }}
      aria-hidden="true"
    >
      <div className="flower-field__fog" />
      <div className="flower-field__ground" />

      <div className="flower-field__grass">
        {grassBlades.map((b) => (
          <div
            key={b.id}
            className="grass-blade"
            style={{
              left: b.left,
              height: `${b.height}px`,
              animationDelay: b.delay,
              animationDuration: b.duration,
              transform: `skewX(${b.skew * breezeAmplitude}deg)`,
            }}
          />
        ))}
      </div>

      <div className="flower-field__flowers">
        {flowers.map((f) => (
          <div
            key={f.id}
            className={`flower flower--${f.type}`}
            style={{
              left: f.left,
              '--stem-height': `${f.stemHeight}px`,
              '--flower-color': f.color,
              '--flower-size': `${f.size}px`,
              animationDelay: f.delay,
              animationDuration: f.duration,
            }}
          >
            <div className="flower__stem" />
            <div className="flower__head">
              {f.type === 'daisy' && (
                <>
                  <div className="petal petal--1" />
                  <div className="petal petal--2" />
                  <div className="petal petal--3" />
                  <div className="petal petal--4" />
                  <div className="petal petal--5" />
                  <div className="flower__center" />
                </>
              )}
              {f.type === 'cosmos' && (
                <>
                  <div className="cosmos-petal cosmos-petal--1" />
                  <div className="cosmos-petal cosmos-petal--2" />
                  <div className="cosmos-petal cosmos-petal--3" />
                  <div className="cosmos-petal cosmos-petal--4" />
                  <div className="cosmos-petal cosmos-petal--5" />
                  <div className="cosmos-petal cosmos-petal--6" />
                  <div className="flower__center" />
                </>
              )}
              {f.type === 'wildflower' && (
                <>
                  <div className="wf-petal wf-petal--1" />
                  <div className="wf-petal wf-petal--2" />
                  <div className="wf-petal wf-petal--3" />
                  <div className="wf-petal wf-petal--4" />
                </>
              )}
              {f.type === 'lavender' && <div className="lavender-spike" />}
              {f.type === 'bluebell' && <div className="bell-cup" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default FlowerField;
