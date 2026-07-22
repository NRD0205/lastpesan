import { useEffect, useRef, useCallback } from 'react';

/**
 * useMousePosition — Custom hook providing high-performance mouse position tracking
 * via a pub/sub listener model. Avoids re-rendering React components on every pixel move.
 */
export default function useMousePosition() {
  const listenersRef = useRef(new Set());

  const subscribe = useCallback((callback) => {
    listenersRef.current.add(callback);
    return () => {
      listenersRef.current.delete(callback);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleMouseMove = (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const pos = { x: e.clientX, y: e.clientY };
          listenersRef.current.forEach((cb) => cb(pos));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return { subscribe };
}
