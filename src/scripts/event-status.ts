export type EventStatus = 'upcoming' | 'running' | 'past';

export function getToday(timeZone: string, now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${value('year')}-${value('month')}-${value('day')}`;
}

export function getEventStatus(startDate: string, endDate: string, today: string): EventStatus {
  if (today < startDate) return 'upcoming';
  return today <= endDate ? 'running' : 'past';
}
