import React, { useRef, useState, useEffect, useCallback } from 'react';
import './MusicPlayer.css';

/**
 * MusicPlayer — Floating ambient music controller (play/pause/volume).
 * Royalty-free ambient audio.
 */
function MusicPlayer({ isPlaying, onToggle }) {
  const audioRef = useRef(null);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(true);
  const [showVolume, setShowVolume] = useState(false);

  // Local audio file in public directory
  const audioSrc = '/song.mp3';

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.loop = true;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setIsMuted(false);
      audio.muted = false;
      audio.play().catch((err) => {
        console.warn('Autoplay prevented or audio load error:', err);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const handleVolumeChange = useCallback((e) => {
    setVolume(parseFloat(e.target.value));
  }, []);

  const handlePlayToggle = () => {
    setIsMuted(false);
    onToggle();
  };

  return (
    <div
      className={`music-player ${isPlaying ? 'music-player--playing' : ''}`}
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        muted={isMuted}
      />

      {/* Volume slider (shows on hover) */}
      <div className={`music-player__volume ${showVolume ? 'music-player__volume--visible' : ''}`}>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
          className="music-player__slider"
          aria-label="Volume"
        />
      </div>

      {/* Play/Pause button */}
      <button
        className="music-player__btn"
        onClick={handlePlayToggle}
        aria-label={isPlaying ? 'Pause ambient music' : 'Play ambient music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="music-player__icon">
          {isPlaying ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </span>

        {/* Animated glow rings when playing */}
        {isPlaying && (
          <>
            <span className="music-player__ring music-player__ring--1" />
            <span className="music-player__ring music-player__ring--2" />
          </>
        )}
      </button>
    </div>
  );
}

export default MusicPlayer;
