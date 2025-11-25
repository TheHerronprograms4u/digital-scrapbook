import React from 'react';
import styles from '../styles/FinalPage.module.css';
import HeartIcon from './icons/HeartIcon';
import StarIcon from './icons/StarIcon';

const FinalPage = ({ navigateTo }) => {
  const renderStickers = (count) => {
    const stickers = [];
    for (let i = 0; i < count; i++) {
      const isHeart = Math.random() < 0.5;
      const Icon = isHeart ? HeartIcon : StarIcon;
      stickers.push(
        <Icon
          key={`sticker-${i}`}
          className={styles.sticker}
          style={{
            top: `${Math.random() * 95}%`,
            left: `${Math.random() * 95}%`,
            fontSize: `${Math.random() * 2 + 1}rem`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      );
    }
    return stickers;
  };

  return (
    <div className={styles['final-page-container']}>
      <div className={styles['sticker-collage']}>
        {renderStickers(15)}
      </div>

      <div className={styles['final-page-content']}>
        <h1 className={styles['love-letter-title']}>A Love Letter to You</h1>
        
        <p className={styles['love-letter-text']}>
          "Write Your Final Letter Here &rarr; [LOVE_LETTER]"
        </p>
        <div className={styles.letter-placeholder}>
          <p>This is where your heartfelt message will go. You can edit this text directly in the code to write a beautiful letter to your girlfriend.</p>
        </div>

        <div className={styles['initials-heart-container']}>
          <HeartIcon />
          <span className={styles.initials}>A & B</span> {/* Replace with your initials */}
        </div>
      </div>

      <button className={styles['back-button']} onClick={() => navigateTo('story-5')}>
        &lt; Back to Last Story
      </button>
    </div>
  );
};

export default FinalPage;