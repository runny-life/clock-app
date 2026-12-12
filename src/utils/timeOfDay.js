export function timeOfDay(hour) {
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function isNight(hour) {
  if (typeof hour !== 'number') return false;

  return hour >= 18 || hour < 5;
}
