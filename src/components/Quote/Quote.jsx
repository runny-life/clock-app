import styles from './Quote.module.scss';
import refreshIcon from '@/assets/images/desktop/icon-refresh.svg';

export default function Quote({ quote, onClickRefreshButton }) {
  return (
    <article className={styles.quote}>
      <blockquote className={styles.content}>
        <p>{`"${quote.quote}"`}</p>
        <footer className={styles.author}>{quote.author}</footer>
      </blockquote>
      <button
        className={styles.refreshButton}
        type={'button'}
        aria-label="Refresh quote"
        onClick={onClickRefreshButton}
      >
        <img src={refreshIcon} alt="" />
      </button>
    </article>
  );
}
