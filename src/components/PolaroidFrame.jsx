import React from 'react';
import styles from '../styles/GalleryPage.module.css';
import HeartIcon from './icons/HeartIcon';
import StarIcon from './icons/StarIcon'; // Import StarIcon

const PolaroidFrame = ({ imgSrc, caption, rotation, stickyNote }) => {
  const randomRotation = rotation || (Math.random() * 20 - 10); // -10 to +10 degrees
  const hasDoodle = Math.random() < 0.6; // Higher chance for doodle
  const hasStickyNote = Math.random() < 0.3; // 30% chance to have a sticky note

  const doodleChoice = Math.random();
  const doodleContent = doodleChoice < 0.5 ? <HeartIcon /> : <StarIcon />; // Randomly choose heart or star

  return (
    <div 
      className={styles['polaroid-frame']} 
      style={{ 
        '--rotation': `${randomRotation}deg` 
      }}
    >
      {hasDoodle && (
        <span className={styles['polaroid-sticker']} style={{ 
          '--sticker-top': `${Math.random() * 20 - 5}px`, 
          '--sticker-right': `${Math.random() * 20 - 5}px`, 
          '--sticker-left': 'auto', // Reset left if right is set
          color: doodleChoice < 0.5 ? 'var(--primary-pink)' : 'var(--accent-lavender)' 
        }}>
          {doodleContent}
        </span>
      )}
      {hasStickyNote && stickyNote && (
        <div className={styles['sticky-note']} style={{ 
          '--note-rotation': `${Math.random() * 8 - 4}deg`, 
          '--note-top': `${Math.random() * 40 - 50}px`, 
          '--note-left': `${Math.random() * 40 - 20}px` 
        }}>
          {stickyNote}
        </div>
      )}
      <img src={imgSrc} alt={caption} className={styles['polaroid-image']} />
      <p className={styles['polaroid-caption']}>{caption}</p>
    </div>
  );
};

export default PolaroidFrame;