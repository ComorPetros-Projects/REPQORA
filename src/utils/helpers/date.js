
import {
  format,
  isToday,
  isYesterday,
  differenceInCalendarDays,
  startOfWeek,
  endOfWeek
} from 'date-fns';

export function formatDate(date, pattern = 'dd MMM yyyy') {
  return format(new Date(date), pattern);
}

export function getRelativeDate(date) {
  const value = new Date(date);

  if (isToday(value)) return 'Today';
  if (isYesterday(value)) return 'Yesterday';

  return format(value, 'dd MMM yyyy');
}

export function getDaysBetween(start, end) {
  return differenceInCalendarDays(
    new Date(end),
    new Date(start)
  );
}

export function getWeekRange(date = new Date()) {
  return {
    start: startOfWeek(date, { weekStartsOn: 1 }),
    end: endOfWeek(date, { weekStartsOn: 1 })
  };
}
