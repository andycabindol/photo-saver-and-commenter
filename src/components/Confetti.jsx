import { useMemo } from 'react';
import styles from './Confetti.module.css';

const COLORS = ['#7c3aed', '#9333ea', '#a855f7', '#c084fc', '#6d28d9', '#8b5cf6', '#d8b4fe', '#a78bfa'];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

export default function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, (_, id) => ({
        id,
        left: randomBetween(0, 100),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        delay: randomBetween(0, 2.5),
        duration: randomBetween(2.5, 4.5),
        width: randomBetween(7, 13),
        height: randomBetween(4, 9),
        drift: randomBetween(-50, 50),
        spin: randomBetween(180, 720),
      })),
    []
  );

  return (
    <div className={styles.confetti} aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={styles.piece}
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            width: `${piece.width}px`,
            height: `${piece.height}px`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            '--drift': `${piece.drift}px`,
            '--spin': `${piece.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}
