import styles from './Cloc.module.scss';
import iconSun from '@/assets/images/desktop/icon-sun.svg';
import iconMoon from '@/assets/images/desktop/icon-moon.svg';
import Error from '@/components/Error/Error.jsx';
import { timeOfDay } from '@/utils/timeOfDay.js';

export default function Cloc({
  location,
  error,
  loading,
  onClickRefreshButton,
  openContent,
  onClickOpenContent,
  formatterTime,
  formatterHour,
  now,
  night,
}) {
  if (loading) return;
  if (error) return <Error message={error} onRetry={onClickRefreshButton} />;

  return (
    <div className={styles.clock}>
      <div className={styles.content}>
        <div className={styles.greeting}>
          {night ? <img src={iconMoon} alt="" /> : <img src={iconSun} alt="" />}
          <span className={styles.greetingText}>
            {timeOfDay(Number(formatterHour.format(now)))}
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
