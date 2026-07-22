import React from 'react';
import './Hills.css';

/**
 * Hills — Multi-layered rolling green hills landscape in front of sunset horizon.
 * Creates depth and warm golden rim light on hill tops.
 */
const Hills = React.memo(function Hills() {
  return (
    <div className="hills-container" aria-hidden="true">
      {/* Background distant hill layer */}
      <svg className="hills-layer hills-layer--far" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="url(#hillFarGrad)"
          d="M0,192L48,181.3C96,171,192,149,288,154.7C384,160,480,192,576,197.3C672,203,768,181,864,165.3C960,149,1056,139,1152,149.3C1248,160,1344,192,1392,208L1440,224L1440,320L0,320Z"
        />
        <defs>
          <linearGradient id="hillFarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7A5020" />
            <stop offset="40%" stopColor="#4A6828" />
            <stop offset="100%" stopColor="#2A4818" />
          </linearGradient>
        </defs>
      </svg>

      {/* Midground hill layer */}
      <svg className="hills-layer hills-layer--mid" viewBox="0 0 1440 320" preserveAspectRatio="none">
        <path
          fill="url(#hillMidGrad)"
          d="M0,224L60,208C120,192,240,160,360,176C480,192,600,256,720,256C840,256,960,192,1080,181.3C1200,171,1320,213,1380,234.7L1440,256L1440,320L0,320Z"
        />
        <defs>
          <linearGradient id="hillMidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8A6025" />
            <stop offset="35%" stopColor="#3D6822" />
            <stop offset="100%" stopColor="#1E3812" />
          </linearGradient>
        </defs>
      </svg>

      {/* Golden rim light highlight line */}
      <div className="hills-rim-glow" />
    </div>
  );
});

export default Hills;
