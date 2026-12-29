import type { ImageMetadata } from 'astro';
import alexander from '../assets/images/alexander-krylov.jpg';
import natalya from '../assets/images/natalya-krylova.jpg';
import valentina from '../assets/images/valentina-yanievich.jpg';

export interface Mentor {
  name: string;
  role: string;
  bio: string;
  quote: string;
  photo: ImageMetadata;
}

export const mentors: Mentor[] = [
  {
    name: 'Александр Крылов',
    role: 'Главный наставник, автор методик',
    bio: 'Более 35 лет исследований и практики. В институте с 2012 года, в 2013 году создал школу, которая сегодня называется Школой ЭкстраВидения. Соавтор метода IskAvi. Помогает человеку увидеть и понять себя.',
    quote: 'Трансформация начинается с честного взгляда внутрь',
    photo: alexander,
  },
  {
    name: 'Наталья Крылова',
    role: 'Создатель системы, директор института',
    bio: 'Основала институт в 2010 году. Путь исследования начала в 11 лет, и первым учителем стал отец. Объединила авторские методики в единую образовательную систему MIR KIYANA. Сегодня отвечает за программы, качество обучения и развитие сообществ.',
    quote: 'Мы не даём волшебных решений. Мы создаём пространство, в котором они рождаются сами',
    photo: natalya,
  },
  {
    name: 'Валентина Яньевич',
    role: 'Тренер-наставник',
    bio: 'Тренер-наставник метода IskAvi и ЭнергоПрактик КИЯНА. Преподаёт в институте 7 лет. Специализируется на семейных отношениях и выстраивании свободной, уверенной и стабильной личности.',
    quote: 'Основа моей жизни — духовный поиск',
    photo: valentina,
  },
];

export const instituteFacts = [
  { value: 'с 2010 года', label: 'работает институт' },
  { value: '35+ лет', label: 'пути у каждого из основателей' },
];
