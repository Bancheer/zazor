export function formatDay(date: string): string {
  return new Intl.DateTimeFormat('ru', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(date));
}
