/** Splits a length of time (milliseconds) into whole days, hours and minutes; null when it is over. */
export function daysHoursMinutes(ms: number) {
  if (ms <= 0) return null;
  const minutes = Math.floor(ms / 60_000);
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 };
}
