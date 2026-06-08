import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { photos } from '../data/photos';
import Confetti from '../components/Confetti';
import styles from './Gallery.module.css';

const CONFETTI_KEY = 'grad-party-confetti-shown';

function shouldShowConfetti(location) {
  if (location.state?.skipConfetti) return false;
  if (sessionStorage.getItem(CONFETTI_KEY)) return false;
  return true;
}

export default function Gallery() {
  const location = useLocation();
  const [showConfetti, setShowConfetti] = useState(() => shouldShowConfetti(location));

  useEffect(() => {
    if (!showConfetti) return;

    sessionStorage.setItem(CONFETTI_KEY, 'true');
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, [showConfetti]);

  return (
    <div className={styles.page}>
      {showConfetti && <Confetti />}

      <header className={styles.header}>
        <h1 className={styles.title}>
          Thank you for attending
          <br />
          Andy&apos;s Grad Party 🎊
        </h1>
        <p className={styles.subtitle}>Tap on a photo to download or leave a message!</p>
      </header>

      <main className={styles.strip}>
        <div className={styles.track}>
          {photos.map((photo) => (
            <Link key={photo.id} to={`/photo/${photo.id}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
