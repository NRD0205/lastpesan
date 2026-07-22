import React, { useMemo } from 'react';
import './Clouds.css';

/**
 * Clouds — Soft volumetric clouds lit by sunset colors.
 * Drifting slowly across the upper horizon.
 */
const Clouds = React.memo(function Clouds() {
  const clouds = useMemo(() => [
    { id: 1, className: 'cloud cloud--1', style: { top: '15%', animationDuration: '110s', animationDelay: '0s' } },
    { id: 2, className: 'cloud cloud--2', style: { top: '25%', animationDuration: '140s', animationDelay: '-35s' } },
    { id: 3, className: 'cloud cloud--3', style: { top: '35%', animationDuration: '95s', animationDelay: '-70s' } },
    { id: 4, className: 'cloud cloud--4', style: { top: '18%', animationDuration: '125s', animationDelay: '-50s' } },
    { id: 5, className: 'cloud cloud--5', style: { top: '42%', animationDuration: '160s', animationDelay: '-20s' } },
  ], []);

  return (
    <div className="clouds-container" aria-hidden="true">
      {clouds.map((cloud) => (
        <div key={cloud.id} className={cloud.className} style={cloud.style}>
          <div className="cloud-blob cloud-blob--main" />
          <div className="cloud-blob cloud-blob--left" />
          <div className="cloud-blob cloud-blob--right" />
          <div className="cloud-rim-light" />
        </div>
      ))}
    </div>
  );
});

export default Clouds;
