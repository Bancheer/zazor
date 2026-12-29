export type Locale = 'en' | 'ru';

export type LessonId = 'message' | 'talk' | 'night' | 'phone' | 'yes' | 'mistake';

interface BaseStep {
  title: string;
  text: string;
}

export type Step =
  | (BaseStep & { type: 'text' })
  | (BaseStep & { type: 'timer'; seconds: number })
  | (BaseStep & { type: 'input'; label: string })
  | (BaseStep & { type: 'choice'; options: string[] })
  | (BaseStep & { type: 'plan'; when: string; then: string });

export interface LessonCopy {
  title: string;
  hook: string;
  steps: Step[];
  evidence: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: { label: string; lessons: string; minute: string; start: string; skip: string; language: string };
  hero: { event: string; reaction: string; title: string; text: string; action: string };
  name: { statement: string; text: string };
  lessons: { title: string; text: string; start: string; duration: (minutes: number) => string };
  minute: {
    title: string;
    text: string;
    start: string;
    stop: string;
    inhale: string;
    exhale: string;
    done: string;
    again: string;
    caution: string;
  };
  method: { title: string; steps: { title: string; text: string }[] };
  honesty: { title: string; items: string[]; text: string };
  footer: { invitation: string; care: string; note: string };
  player: {
    all: string;
    step: (current: number, total: number) => string;
    back: string;
    next: string;
    startTimer: string;
    timerDone: string;
    planLabelWhen: string;
    planLabelThen: string;
    planLead: string;
    copy: string;
    copied: string;
    copyFailed: string;
    finish: string;
    privacy: string;
    evidence: string;
    nextLesson: string;
  };
  lessonCopy: Record<LessonId, LessonCopy>;
}
