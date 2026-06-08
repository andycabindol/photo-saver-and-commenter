import { Link, useParams, Navigate } from 'react-router-dom';
import { getPhotoById, getPhotoNeighbors } from '../data/photos';
import CommentSection from '../components/CommentSection';
import styles from './PhotoDetail.module.css';

export default function PhotoDetail() {
  const { id } = useParams();
  const photo = getPhotoById(id);
  const { prev, next } = getPhotoNeighbors(id);

  if (!photo) return <Navigate to="/" replace />;

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <Link to="/" state={{ skipConfetti: true }} className={styles.back}>
          ← All photos
        </Link>
        <p className={styles.saveHint}>
          Touch and hold the photo
          <br />
          and press &ldquo;Save to Photos&rdquo;
        </p>
      </header>

      <main className={styles.content} key={id}>
        <div className={styles.viewer}>
          {prev ? (
            <Link to={`/photo/${prev.id}`} className={styles.navPrev} aria-label="Previous photo">
              ‹
            </Link>
          ) : (
            <span className={styles.navSpacer} aria-hidden="true" />
          )}

          <div className={styles.imageWrap}>
            <img key={photo.id} src={photo.src} alt={photo.alt} />
            <div className={styles.holdOverlay} aria-hidden="true">
              <span className={styles.holdRipple} />
              <span className={`${styles.holdRipple} ${styles.holdRippleDelay}`} />
              <span className={styles.holdPress}>
                <span className={styles.holdDot} />
              </span>
            </div>
          </div>

          {next ? (
            <Link to={`/photo/${next.id}`} className={styles.navNext} aria-label="Next photo">
              ›
            </Link>
          ) : (
            <span className={styles.navSpacer} aria-hidden="true" />
          )}
        </div>

        <CommentSection key={photo.id} photoId={photo.id} />
      </main>
    </div>
  );
}
