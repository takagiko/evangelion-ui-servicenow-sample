export const TIME_LIMITS = {hours: 99, minutes: 59, seconds: 59};
const MAX_DURATION =
  TIME_LIMITS.hours * 3600 + TIME_LIMITS.minutes * 60 + TIME_LIMITS.seconds;

export function normalizeDuration(seconds) {
  if (!Number.isFinite(seconds)) return 300;
  return Math.min(MAX_DURATION, Math.max(0, Math.trunc(seconds)));
}

export function splitSeconds(totalSeconds) {
  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

export function splitCentiseconds(totalCentiseconds) {
  const max = MAX_DURATION * 100 + 99;
  const bounded = Number.isFinite(totalCentiseconds)
    ? Math.min(max, Math.max(0, Math.trunc(totalCentiseconds)))
    : 0;
  return {
    ...splitSeconds(Math.floor(bounded / 100)),
    centiseconds: bounded % 100
  };
}
