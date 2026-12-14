import styles from './Info.module.scss';

export default function Info({
  location,
  open,
  weekDay,
  dayOfYear,
  weekNumber,
}) {
  return (
    <section className={styles.info} data-open={open}>
      <div className={styles.inner}>
        <dl className={styles.list}>
          <div className={styles.card}>
            <dt className={styles.title}>CURRENT TIMEZONE</dt>
            <dd className={styles.text}>{location.timezone}</dd>
          </div>
          <div className={styles.card}>
            <dt className={styles.title}>Day of the year</dt>
            <dd className={styles.text}>{dayOfYear}</dd>
          </div>
        </dl>
        <hr className={styles.separator} />
        <dl className={styles.list}>
          <div className={styles.card}>
            <dt className={styles.title}>Day of the week</dt>
            <dd className={styles.text}>{weekDay}</dd>
          </div>
          <div className={styles.card}>
            <dt className={styles.title}>Week number</dt>
            <dd className={styles.text}>{weekNumber}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
