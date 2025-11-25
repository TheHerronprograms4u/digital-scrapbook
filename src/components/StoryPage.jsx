import React from 'react';
import styles from '../styles/StoryPage.module.css';
import HeartIcon from './icons/HeartIcon';
import StarIcon from './icons/StarIcon';

const StoryPage = ({ title, content, imgSrc, imgAlt, pageNumber, totalPages, navigateTo }) => {
  const renderDoodles = (count) => {
    const doodles = [];
    for (let i = 0; i < count; i++) {
      const isHeart = Math.random() < 0.5;
      const Icon = isHeart ? HeartIcon : StarIcon;
      const color = isHeart ? 'var(--primary-pink)' : 'var(--accent-lavender)';
      doodles.push(
        <Icon
          key={`doodle-${pageNumber}-${i}`}
          className={styles.sticker}
          style={{
            top: `${Math.random() * 80 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
            fontSize: `${Math.random() * 1.5 + 1}rem`,
            color: color,
            transform: `rotate(${Math.random() * 30 - 15}deg)`,
          }}
        />
      );
    }
    return doodles;
  };

  const renderWashiTape = (count) => {
    const tapes = [];
    for (let i = 0; i < count; i++) {
      const color = Math.random() < 0.5 ? 'var(--secondary-blue)' : 'var(--primary-pink)';
      tapes.push(
        <div
          key={`tape-${pageNumber}-${i}`}
          className={styles['washi-tape']}
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 90}%`,
            width: `${Math.random() * 60 + 50}px`,
            backgroundColor: color,
            '--tape-rotation': `${Math.random() * 30 - 15}deg`,
          }}
        />
      );
    }
    return tapes;
  };

  return (
    <div className={styles['story-page-container']}>
      {renderDoodles(5)}
      {renderWashiTape(3)}

      <div className={styles['page-content']}>
        <h1 className={styles['story-title']}>{title}</h1>
        {imgSrc && (
          <div className={styles['story-image-frame']} style={{'--frame-rotation': `${Math.random() * 8 - 4}deg`}}>
            <img src={imgSrc} alt={imgAlt} className={styles['story-image']} />
          </div>
        )}
        {content.map((paragraph, index) => (
          <p key={index} className={styles['story-text']}>{paragraph}</p>
        ))}
      </div>

      <div className={styles['story-nav-buttons']}>
        {pageNumber > 1 && (
          <button className={styles['story-nav-button']} onClick={() => navigateTo(`story-${pageNumber - 1}`)}>
            Previous
          </button>
        )}
        {pageNumber < totalPages && (
          <button className={styles['story-nav-button']} onClick={() => navigateTo(`story-${pageNumber + 1}`)}>
            Next
          </button>
        )}
        {pageNumber === totalPages && (
          <button className={styles['story-nav-button']} onClick={() => navigateTo('final')}>
            To Final Page
          </button>
        )}
      </div>

      <button className={styles['back-button']} onClick={() => navigateTo('gallery')} style={{marginTop: '20px'}}>
        &lt; Back to Album
      </button>
    </div>
  );
};

export default StoryPage;