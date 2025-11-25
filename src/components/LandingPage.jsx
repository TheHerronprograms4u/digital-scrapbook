import React from 'react';
import styles from '../styles/LandingPage.module.css';
import HeartIcon from './icons/HeartIcon'; // Assuming HeartIcon is in components/icons

const LandingPage = ({ navigateTo }) => {
  return (
    <div className={styles['landing-page']}>
      {/* Animated Heart Doodles */}
      <HeartIcon className={styles['heart-doodle']} style={{ top: '70%', left: '10%', animationDelay: '0s', fontSize: '1.5rem' }} />
      <HeartIcon className={styles['heart-doodle']} style={{ top: '50%', left: '80%', animationDelay: '1.5s', fontSize: '2rem' }} />
      <HeartIcon className={styles['heart-doodle']} style={{ top: '80%', left: '40%', animationDelay: '3s', fontSize: '1.8rem' }} />
      <HeartIcon className={styles['heart-doodle']} style={{ top: '60%', left: '25%', animationDelay: '4.5s', fontSize: '2.2rem' }} />
      <HeartIcon className={styles['heart-doodle']} style={{ top: '40%', left: '60%', animationDelay: '6s', fontSize: '1.7rem' }} />

      <h1 className={styles.title}>Our Little Love Scrapbook</h1>
      <p className={styles.subtitle}>Made with love for us.</p>
      <button 
        className={styles['open-button']}
        onClick={() => navigateTo('gallery')} // Navigate to the gallery page
      >
        Open Our Scrapbook
      </button>
    </div>
  );
};

export default LandingPage;