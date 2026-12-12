const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function getDayOfYear(date) {
  const utcDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const utcStartOfYear = Date.UTC(date.getFullYear(), 0, 1);

  return Math.floor((utcDate - utcStartOfYear) / MS_PER_DAY) + 1;
}

export function getISOWeek(date) {
  const target = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );

  const dayNum = target.getUTCDay() || 7;

  target.setUTCDate(target.getUTCDate() + 4 - dayNum);

  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));

  return Math.ceil(((target - yearStart) / MS_PER_DAY + 1) / 7);
}
