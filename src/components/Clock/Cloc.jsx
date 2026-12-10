import styles from './Cloc.module.scss';
import { useNow } from '@/hooks/useNow.jsx';
import { useMemo } from 'react';
import iconSun from '@/assets/images/desktop/icon-sun.svg';
import Error from '@/components/Error/Error.jsx';

export default function Cloc({
  location,
  error,
  loading,
  onClickRefreshButton,
  openContent,
  onClickOpenContent,
}) {
  const now = useNow();

  const locale = navigator.language;
  const formatter = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(locale, {
        timeZone: location.timezone,
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return null;
    }
  }, [location, locale]);

  if (loading) return;
  if (error) return <Error message={error} onRetry={onClickRefreshButton} />;

  return (
    <div className={styles.clock}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          <img src={iconSun} alt="" />
          <span className={styles.greetingText}>
            GOOD MORNING<span>, IT’S CURRENTLY</span>
          </span>
        </div>
        <time className={styles.time}>
          {formatter.format(now)}
          <span className={styles.timeCode}>{location.code}</span>
        </time>
        <p className={styles.location}>
          {location.city}, {location.countryCode}
        </p>
      </div>
      <button
        className={styles.button}
        type={'button'}
        aria-expanded={openContent}
        onClick={onClickOpenContent}
      >
        {openContent ? 'less' : 'more'}
        <span className={styles.icon}></span>
      </button>
    </div>
  );
}
