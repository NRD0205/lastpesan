import React, { useState, useCallback } from 'react';
import './App.css';

// Hooks
import useMousePosition from './hooks/useMousePosition';
import useScrollProgress from './hooks/useScrollProgress';

// Background Components
import Sky from './components/Sky/Sky';
import Sun from './components/Sun/Sun';
import Clouds from './components/Clouds/Clouds';
import Birds from './components/Birds/Birds';
import Hills from './components/Hills/Hills';
import Particles from './components/Particles/Particles';

// Content & Foreground Components
import Navbar from './components/Navbar/Navbar';
import PoemCard from './components/PoemCard/PoemCard';
import FlowerField from './components/FlowerField/FlowerField';
import FloatingPetals from './components/FloatingPetals/FloatingPetals';
import MouseTrail from './components/MouseTrail/MouseTrail';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import Footer from './components/Footer/Footer';
import IntroOverlay from './components/IntroOverlay/IntroOverlay';

function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isIntroActive, setIsIntroActive] = useState(true);
  const [renderIntro, setRenderIntro] = useState(true);
  const { subscribe } = useMousePosition();
  const scrollProgress = useScrollProgress();

  const handleEnter = useCallback(() => {
    setIsIntroActive(false);
    setIsMusicPlaying(true);
    setTimeout(() => {
      setRenderIntro(false);
    }, 1000);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setIsMusicPlaying((prev) => !prev);
  }, []);

  return (
    <div className="app-shell" id="home">
      {/* 1. Dynamic Storytelling Background Layers */}
      <Sky scrollProgress={scrollProgress} />
      <Sun scrollProgress={scrollProgress} />
      <Clouds />
      <Birds scrollProgress={scrollProgress} />
      <Particles />
      <Hills />

      {/* 2. Navigation Bar */}
      <div className={isIntroActive ? 'element--hidden' : 'element--visible'}>
        <Navbar
          onToggleMusic={handleToggleMusic}
          isMusicPlaying={isMusicPlaying}
        />
      </div>

      {/* 3. Main Letter Content for Kak Zee */}
      <main className={`main-content ${isIntroActive ? 'main-content--hidden' : 'main-content--visible'}`}>
        <PoemCard />
      </main>

      {/* 4. Foreground Flowers & Petals */}
      <FlowerField scrollProgress={scrollProgress} />
      <FloatingPetals />

      {/* 5. Interactive Features */}
      <MusicPlayer isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
      <MouseTrail subscribe={subscribe} />

      {/* 6. Footer */}
      <div className={isIntroActive ? 'element--hidden' : 'element--visible'}>
        <Footer />
      </div>

      {/* 7. Sunset Intro Overlay */}
      {renderIntro && (
        <IntroOverlay onEnter={handleEnter} isActive={isIntroActive} />
      )}
    </div>
  );
}

export default App;
