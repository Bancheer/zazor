import type { ImageMetadata } from 'astro';
import groupClass from '../assets/images/group-class.jpg';
import individualWork from '../assets/images/individual-work.jpg';
import outdoorPractice from '../assets/images/outdoor-practice.jpg';
import { links } from './site';

export interface Direction {
  id: string;
  /** First-person reason a visitor may recognise. */
  reason: string;
  name: string;
  topic: string;
  subtitle: string;
  format: string;
  activity: string;
  url: string | null;
  image: { src: ImageMetadata; alt: string } | null;
}

export const directions: Direction[] = [
  {
    id: 'iskavi',
    reason: 'Одни и те же ситуации повторяются',
    name: 'Метод IskAvi',
    topic: 'Жизненные сценарии: внутреннее состояние и опыт семьи',
    subtitle: 'Прежде ЭнергоКаузология',
    format: 'Только индивидуально, с поддержкой наставника',
    activity:
      'Разбираетесь, в чём причина повторяющихся ситуаций, осознаёте её и учитесь справляться',
    url: links.iskavi,
    image: { src: individualWork, alt: 'Женщина за рабочим столом с ноутбуком и тетрадью' },
  },
  {
    id: 'extravidenie',
    reason: 'Хочу отличать ощущения от ожиданий',
    name: 'Школа ЭкстраВидения',
    topic: 'Восприятие и интуиция',
    subtitle: 'Школа Александра Крылова',
    format: 'Живая группа, 2,5 месяца',
    activity:
      'Учитесь замечать внутренние образы и ощущения, отличать их от ожиданий и проверять свои впечатления фактами',
    url: links.extraVidenie,
    image: { src: groupClass, alt: 'Участники занятия беседуют в парах и делают записи' },
  },
  {
    id: 'practices',
    reason: 'Хочу разобрать одну тему вместе с группой',
    name: 'ЭнергоПрактики КИЯНА',
    topic: 'Прощение, честность с собой, страхи, отношение к деньгам',
    subtitle: 'Осознанные медитации с ведущим',
    format: 'Групповая встреча на одну жизненную тему, после неё — запись',
    activity:
      'Участвуете в беседе о теме, затем в медитации с ведением голосом и продолжаете практику дома',
    url: null,
    image: { src: outdoorPractice, alt: 'Небольшая группа на встрече в парке' },
  },
  {
    id: 'taro',
    reason: 'Интересен язык символов',
    name: 'Школа ТАРО MIR KIYANA',
    topic: 'Карты ТАРО как символическая система',
    subtitle: 'Способ осмыслить внутренние процессы и жизненные ситуации, а не предсказание будущего',
    format: 'Образовательная программа',
    activity: 'Изучаете символику карт, принципы работы с ними и методы интерпретации',
    url: null,
    image: null,
  },
];
