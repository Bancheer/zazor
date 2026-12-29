import { links } from './site';

export interface CourseEvent {
  id: string;
  topicId: string;
  name: string;
  startDate: string;
  /** Last day of the event, inclusive. */
  endDate: string;
  details: string[];
  description: string;
  url: string | null;
}

export const events: CourseEvent[] = [
  {
    id: 'reset-2026',
    topicId: 'practices',
    name: 'ЭнергоПрактика «Перезагрузка»',
    startDate: '2026-12-25',
    endDate: '2027-01-03',
    details: ['Live', '10 дней', 'До 3 января'],
    description:
      'Ежегодная практика: подводим итоги года, завершаем начатое и запускаем процессы на новый год.',
    url: null,
  },
  {
    id: 'extravidenie-2027',
    topicId: 'extravidenie',
    name: 'Школа ЭкстраВидения',
    startDate: '2027-01-15',
    endDate: '2027-03-31',
    details: ['Live', '2,5 месяца', 'Группа до 16 человек', 'Александр Крылов'],
    description:
      'Авторская программа развития восприятия, внимания и интуиции. Основа обучения — практика: много упражнений, чтобы выработать и закрепить ключевые навыки.',
    url: links.extraVidenie,
  },
];
