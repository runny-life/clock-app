import styles from './Quote.module.scss';
import refreshIcon from '@/assets/images/desktop/icon-refresh.svg';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage.jsx';

export default function Quote({
  quote,
  onClickRefreshButton,
  loading,
  error,
  contentOpen,
}) {
  if (loading) return <p>Loading...</p>;
  if (error) {
    return <ErrorMessage message={error} onRetry={onClickRefreshButton} />;
  }
  if (!quote) return null;

  return (
    <div className={styles.quote} data-content-open={contentOpen}>
      <blockquote className={styles.content}>
        <p>“{quote.quote}”</p>
        <footer className={styles.author}>{quote.author}</footer>
      </blockquote>
      <button
        className={styles.refreshButton}
        type="button"
        aria-label="Refresh quote"
        onClick={onClickRefreshButton}
      >
        <img src={refreshIcon} alt="" />
      </button>
    </div>
  );
}
