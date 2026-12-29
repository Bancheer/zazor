import type { LessonId } from './types';

export interface Lesson {
  id: LessonId;
  minutes: number;
  color: string;
  ink: string;
  source: { label: string; url: string };
}

const doi = (id: string) => `https://doi.org/${id}`;

export const lessons: Lesson[] = [
  {
    id: 'message',
    minutes: 4,
    color: 'var(--ember)',
    ink: 'var(--plum)',
    source: {
      label: 'Lieberman et al., Psychological Science, 2007',
      url: doi('10.1111/j.1467-9280.2007.01916.x'),
    },
  },
  {
    id: 'talk',
    minutes: 5,
    color: 'var(--lemon)',
    ink: 'var(--plum)',
    source: {
      label: 'Kross et al., Journal of Personality and Social Psychology, 2014',
      url: doi('10.1037/a0035173'),
    },
  },
  {
    id: 'night',
    minutes: 4,
    color: 'var(--plum)',
    ink: 'var(--white)',
    source: {
      label: 'Borkovec et al., Behaviour Research and Therapy, 1983',
      url: doi('10.1016/0005-7967(83)90206-1'),
    },
  },
  {
    id: 'phone',
    minutes: 3,
    color: 'var(--mint)',
    ink: 'var(--plum)',
    source: {
      label: 'Bowen & Marlatt, Psychology of Addictive Behaviors, 2009',
      url: doi('10.1037/a0017127'),
    },
  },
  {
    id: 'yes',
    minutes: 4,
    color: 'var(--rose)',
    ink: 'var(--plum)',
    source: {
      label: 'Gollwitzer & Sheeran, Advances in Experimental Social Psychology, 2006',
      url: doi('10.1016/S0065-2601(06)38002-1'),
    },
  },
  {
    id: 'mistake',
    minutes: 5,
    color: 'var(--lilac)',
    ink: 'var(--plum)',
    source: {
      label: 'Breines & Chen, Personality and Social Psychology Bulletin, 2012',
      url: doi('10.1177/0146167212445599'),
    },
  },
];
