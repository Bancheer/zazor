import { directions } from './directions';

export const topics = [
  { id: 'general', label: 'Общий вопрос' },
  ...directions.map(({ id, name }) => ({ id, label: name })),
  { id: 'schedule', label: 'Расписание и даты' },
  { id: 'community', label: 'Сообщества MIR KIYANA' },
];
