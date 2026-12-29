const SCHOOL_URL = 'https://school.mirkiyana.com/ru';

export const site = {
  title: 'MIR KIYANA — международный институт развития',
  description:
    'Понимать себя можно научиться. Четыре направления обучения в международном институте развития MIR KIYANA: личная работа с наставником, живые группы, практики и записанные курсы.',
  email: 'iska@mirkiyana.com',
  timeZone: 'Europe/Bratislava',
};

export const links = {
  iskavi: `${SCHOOL_URL}/`,
  extraVidenie: `${SCHOOL_URL}/extravidenie/#top`,
  privacy: `${SCHOOL_URL}/privacy/`,
  terms: `${SCHOOL_URL}/terms/`,
  withdrawal: `${SCHOOL_URL}/withdrawal-instruction/`,
  trustpilot: null as string | null,
  community: null as string | null,
};

export const navigation = [
  { label: 'Направления', href: '#directions' },
  { label: 'Расписание', href: '#schedule' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Сообщество', href: '#community' },
  { label: 'Команда', href: '#team' },
  { label: 'FAQ', href: '#faq' },
];

export const legalLinks = [
  { label: 'Политика защиты персональных данных', href: links.privacy },
  { label: 'Условия предоставления услуг', href: links.terms },
  { label: 'Инструкция о праве на отказ от договора', href: links.withdrawal },
];

export const disclaimer =
  'Программы MIR KIYANA носят образовательный характер и относятся к сфере личностного развития. Они не являются медицинской, психотерапевтической или психологической помощью, не включают диагностику и лечение и не заменяют обращение к врачу, психотерапевту или психологу. Индивидуальные результаты не гарантируются.';
