import { en } from './en';
import { ru } from './ru';
import type { Dictionary, LessonId, Locale } from './types';

export const dictionaries: Record<Locale, Dictionary> = { en, ru };

const prefix = (locale: Locale) => (locale === 'en' ? '' : `/${locale}`);

export const homePath = (locale: Locale) => `${prefix(locale)}/`;

export const lessonPath = (locale: Locale, id: LessonId) => `${prefix(locale)}/lessons/${id}/`;
