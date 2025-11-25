import React, { useState, useRef, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import GalleryPage from './components/GalleryPage';
import StoryPage from './components/StoryPage';
import FinalPage from './components/FinalPage';
import Mundo from './assets/Mundo.mp3';
import './App.css';

const storyPagesData = [
  {
    id: 'story-1',
    title: 'How We Met',
    content: [
      "It all started on a rainy Tuesday evening...",
      "We locked eyes across the crowded coffee shop, and I knew right then. It felt like a scene straight out of a romantic movie, didn't it?",
      "We talked for hours, oblivious to the world around us. It was the easiest conversation I've ever had, and I knew I wanted many more."
    ],
    imgSrc: 'https://via.placeholder.com/400x250/F8BBD0/FFFFFF?text=Coffee+Shop',
    imgAlt: 'Our first meeting spot'
  },
  {
    id: 'story-2',
    title: 'Our Favorite Memories',
    content: [
      "From spontaneous road trips to quiet evenings in, every moment with you is a treasure.",
      "Remember that time we tried to bake and ended up covered in flour? Or our first picnic under the stars?",
      "These memories, big and small, are the threads that weave our beautiful story together."
    ],
    imgSrc: 'https://via.placeholder.com/400x250/B3E5FC/FFFFFF?text=Adventures',
    imgAlt: 'Adventure memory'
  },
  {
    id: 'story-3',
    title: 'Your Smile',
    content: [
      "Your smile is my favorite thing in the world. It lights up my day and melts my heart every single time.",
      "Whether it's a giggle at a silly joke or a radiant beam of happiness, it's pure magic.",
      "Keep shining, my love. Your smile is a masterpiece."
    ],
    imgSrc: 'https://via.placeholder.com/400x250/E1BEE7/FFFFFF?text=Your+Smile',
    imgAlt: 'Picture of your smile'
  },
  {
    id: 'story-4',
    title: 'Reasons I Love You',
    content: [
      "Where do I even begin? Your kindness, your strength, your silly quirks, your unwavering support...",
      "Every single thing about you is something to adore. You make me a better person.",
      "Thank you for being you, in every beautiful way possible. My love for you grows daily."
    ],
    imgSrc: 'https://via.placeholder.com/400x250/FFCDD2/FFFFFF?text=Reasons+I+Love+You',
    imgAlt: 'Reasons I Love You'
  },
  {
    id: 'story-5',
    title: 'My Promise to You',
    content: [
      "My dearest, I promise to cherish you, support you, and make you laugh every single day.",
      "I promise to be your partner in crime, your confidant, and your biggest fan.",
      "My love for you is endless, and I promise to spend forever proving it to you."
    ],
    imgSrc: 'https://via.placeholder.com/400x250/C8E6C9/FFFFFF?text=Promise',
    imgAlt: 'My promise to you'
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const audioRef = useRef(null);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const toggleMusic = () => {
    setIsPlayingMusic(!isPlayingMusic);
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlayingMusic) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlayingMusic]);

  const totalStoryPages = storyPagesData.length;

  const renderPage = () => {
    if (currentPage.startsWith('story-')) {
      const pageNum = parseInt(currentPage.split('-')[1]);
      const story = storyPagesData[pageNum - 1];
      if (story) {
        return (
          <StoryPage
            title={story.title}
            content={story.content}
            imgSrc={story.imgSrc}
            imgAlt={story.imgAlt}
            pageNumber={pageNum}
            totalPages={totalStoryPages}
            navigateTo={navigateTo}
          />
        );
      }
    }

    switch (currentPage) {
      case 'landing':
        return <LandingPage navigateTo={navigateTo} />;
      case 'gallery':
        return <GalleryPage navigateTo={navigateTo} />;
      case 'final':
        return <FinalPage navigateTo={navigateTo} />;
      default:
        return <LandingPage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
      <button 
        className="music-player-button" 
        onClick={toggleMusic}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: 'var(--accent-lavender)',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          padding: '10px 20px',
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          cursor: 'pointer',
          boxShadow: '0 4px 10px var(--shadow-color)',
          zIndex: 1000,
          transition: 'all 0.3s ease',
        }}
      >
        {isPlayingMusic ? 'Pause Music' : 'Play Music'}
      </button>
      <audio ref={audioRef} src={Mundo} loop />
    </div>
  );
}

export default App;