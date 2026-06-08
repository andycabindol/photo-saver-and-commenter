import { useEffect, useState } from 'react';
import { getComments, addComment } from '../utils/storage';
import styles from './CommentSection.module.css';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function CommentSection({ photoId }) {
  const [comments, setComments] = useState(() => getComments(photoId));
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setComments(getComments(photoId));
    setText('');
    setError('');
  }, [photoId]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const comment = addComment(photoId, { name, text });
      setComments((prev) => [...prev, comment]);
      setText('');
      setError('');
    } catch {
      setError('Could not save your message. Please try again.');
    }
  }

  return (
    <section className={styles.section}>
      {comments.length === 0 && (
        <p className={styles.empty}>Be the first to leave a message!</p>
      )}

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label className={styles.field}>
            <span className={styles.label}>Message</span>
            <input
              type="text"
              className={styles.input}
              placeholder="Congrats!"
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              required
            />
          </label>
          <label className={`${styles.field} ${styles.fieldFrom}`}>
            <span className={styles.label}>From (Optional)</span>
            <input
              type="text"
              className={styles.input}
              placeholder="Guest"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
            />
          </label>
        </div>
        <button type="submit" className={styles.submit} disabled={!text.trim()}>
          Post message
        </button>
        {error && <p className={styles.error}>{error}</p>}
      </form>

      {comments.length > 0 && (
        <>
          <h2 className={styles.heading}>Messages</h2>
          <ul className={styles.list}>
            {comments.map((comment) => (
              <li key={comment.id} className={styles.comment}>
                <div className={styles.commentHeader}>
                  <span className={styles.author}>{comment.name}</span>
                  <time className={styles.date} dateTime={comment.createdAt}>
                    {formatDate(comment.createdAt)}
                  </time>
                </div>
                <p className={styles.commentText}>{comment.text}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
