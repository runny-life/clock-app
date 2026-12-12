import styles from './Clock.module.scss';
import iconSun from '@/assets/images/desktop/icon-sun.svg';
import iconMoon from '@/assets/images/desktop/icon-moon.svg';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage.jsx';
import { timeOfDay } from '@/utils/timeOfDay.js';

export default function Clock({
  location,
  error,
  loading,
  onClickRefreshButton,
  openContent,
  onClickOpenContent,
  formatterTime,
  now,
  hour,
  night,
}) {
  if (loading) return null;
  if (error) {
    return <ErrorMessage message={error} onRetry={onClickRefreshButton} />;
  }

  return (
    <div className={styles.clock}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          <img src={night ? iconMoon : iconSun} alt="" />
          <span className={styles.greetingText}>
            {timeOfDay(hour)}
            <span>, IT’S CURRENTLY</span>
          </span>
        </div>
        <time className={styles.time}>
          {formatterTime.format(now)}
          <span className={styles.timeCode}>{location.code}</span>
        </time>
        <p className={styles.location}>
          {location.city}, {location.countryCode}
        </p>
      </div>
      <button
        className={styles.button}
        type="button"
        aria-expanded={openContent}
        onClick={onClickOpenContent}
      >
        {openContent ? 'less' : 'more'}
        <span className={styles.icon}></span>
      </button>
    </div>
  );
}
