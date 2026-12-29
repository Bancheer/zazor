import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Zazor. Learn to use the second before you react',
    description:
      'Six short, free lessons for the moment between what happens and what you do. No account, about four minutes each.',
  },
  nav: {
    label: 'Main',
    lessons: 'Lessons',
    minute: 'One minute',
    start: 'Start a lesson',
    skip: 'Skip to content',
    language: 'Language',
  },
  hero: {
    event: 'Something happens.',
    reaction: 'You react.',
    title: 'There is a second in between',
    text: 'Zazor teaches you to notice it and use it. Six short lessons, free, no account.',
    action: 'Start the first lesson',
  },
  name: {
    statement: 'Machines are built with a small gap between the parts. Without it, they seize.',
    text: 'In Russian that gap is called zazor. People need one too: between the message and the reply, the request and the yes, the mistake and the verdict on yourself.',
  },
  lessons: {
    title: 'Where does yours close?',
    text: 'Pick the moment you know best. Any order works.',
    start: 'Start',
    duration: (minutes) => `About ${minutes} minutes`,
  },
  minute: {
    title: 'One minute in the gap',
    text: 'Breathe in as it opens, out as it closes.',
    start: 'Start the minute',
    stop: 'Stop',
    inhale: 'In',
    exhale: 'Out',
    done: 'That was a minute',
    again: 'Once more',
    caution: 'Keep it comfortable. If you feel dizzy, stop and breathe as usual.',
  },
  method: {
    title: 'Each lesson widens it a little',
    steps: [
      { title: 'Notice', text: 'Catch the moment before the reaction: a tight jaw, a hand on the phone.' },
      { title: 'Name', text: 'Say exactly what is going on. Facts on one side, feelings on the other.' },
      { title: 'Choose', text: 'Decide what you will do, and write it as a plan for next time.' },
    ],
  },
  honesty: {
    title: 'What you will not find here',
    items: ['Gurus', 'Streaks', 'A new you by Monday'],
    text: 'Every lesson names the study behind it and says where that study stops. Zazor is education. It does not diagnose or treat anything and does not replace a doctor or a therapist.',
  },
  footer: {
    invitation: 'Next time, take the second',
    care: 'If you are in danger or thinking about harming yourself, call your local emergency number or tell someone close to you now.',
    note: 'What you type in a lesson stays in your browser and disappears when you close the page.',
  },
  player: {
    all: 'All lessons',
    step: (current, total) => `Step ${current} of ${total}`,
    back: 'Back',
    next: 'Next',
    startTimer: 'Start',
    timerDone: 'Done. Go on when you are ready.',
    planLabelWhen: 'When',
    planLabelThen: 'I will',
    planLead: 'Change the words until they sound like you.',
    copy: 'Copy the plan',
    copied: 'Copied',
    copyFailed: 'Could not copy. Select the text and copy it by hand.',
    finish: 'Finish',
    privacy: 'What you type is not saved or sent.',
    evidence: 'Where this comes from',
    nextLesson: 'Next lesson',
  },
  lessonCopy: {
    message: {
      title: 'A message that stings',
      hook: 'Your thumbs are already typing. Give them twenty seconds.',
      steps: [
        {
          type: 'timer',
          seconds: 20,
          title: 'Don’t answer yet',
          text: 'Let your shoulders drop. Look at something further away than the screen.',
        },
        {
          type: 'input',
          title: 'Name what you feel',
          text: 'Not “bad”. Look for the exact word: dismissed, embarrassed, scared, jealous, tired.',
          label: 'Right now I feel',
        },
        {
          type: 'input',
          title: 'Now only the words',
          text: 'Write what the message literally says. Leave out the tone you heard.',
          label: 'It says',
        },
        {
          type: 'choice',
          title: 'What do you want to do?',
          text: 'All four are fine. The point is that you pick.',
          options: ['Reply now, in one sentence', 'Reply in an hour', 'Ask what they meant', 'Not reply'],
        },
        {
          type: 'plan',
          title: 'Your plan for next time',
          text: '',
          when: 'a message stings',
          then: 'wait twenty seconds before I type',
        },
      ],
      evidence:
        'In a brain-imaging study, choosing a word for an emotion went together with a weaker response in the amygdala, which is involved in reacting to threat. People looked at photos of faces, not at messages from their boss, so the step to real life is ours.',
    },
    talk: {
      title: 'Before a hard conversation',
      hook: 'Talk to yourself the way a calm friend would: by name.',
      steps: [
        {
          type: 'input',
          title: 'What is it about?',
          text: 'One sentence, as if you were explaining it to a stranger.',
          label: 'The conversation is about',
        },
        {
          type: 'input',
          title: 'Ask yourself by name',
          text: 'Swap “I” for your own name: “Why is Anna nervous about this?” Answer the same way.',
          label: 'The answer, by name',
        },
        {
          type: 'input',
          title: 'What must they hear?',
          text: 'One thing. If there are three, keep the one you would regret not saying.',
          label: 'The one thing',
        },
        {
          type: 'input',
          title: 'Write your first sentence',
          text: 'Begin with a fact, not with “you always”.',
          label: 'I will start with',
        },
        {
          type: 'plan',
          title: 'Your plan for the conversation',
          text: '',
          when: 'I hear my voice rising',
          then: 'pause and repeat my first sentence',
        },
      ],
      evidence:
        'Across seven studies, people who thought about a stressful moment using their own name instead of “I” felt less distress about it. The situations included first impressions and public speaking. A quarrel at home was not tested.',
    },
    night: {
      title: 'Thoughts at 3 a.m.',
      hook: 'Night is a bad office. Book the worry for tomorrow.',
      steps: [
        {
          type: 'text',
          title: 'Dim the screen',
          text: 'As low as you can still read. There are four short steps left.',
        },
        {
          type: 'input',
          title: 'What is the thought?',
          text: 'One line. You don’t have to solve it.',
          label: 'I keep thinking about',
        },
        {
          type: 'choice',
          title: 'When will you think about it?',
          text: 'Give it half an hour tomorrow, and not in bed.',
          options: ['Before lunch', 'In the afternoon', 'In the early evening'],
        },
        {
          type: 'timer',
          seconds: 60,
          title: 'Let the bed hold you',
          text: 'Notice where your body touches the mattress. If the thought returns, tell it: tomorrow.',
        },
        {
          type: 'plan',
          title: 'Your plan for the night',
          text: '',
          when: 'the thought comes back',
          then: 'remind myself it already has a time',
        },
      ],
      evidence:
        'In two experiments, people who called themselves worriers learned to put worry off to a set half hour each day. After four weeks they worried less than those who got no instructions. If sleep has been bad for weeks, talk to a doctor.',
    },
    phone: {
      title: 'Your hand reaches for the phone',
      hook: 'The urge passes whether or not you obey it.',
      steps: [
        {
          type: 'input',
          title: 'Where is the urge?',
          text: 'Find it in the body: fingers, chest, throat, behind the eyes.',
          label: 'I feel it in',
        },
        {
          type: 'timer',
          seconds: 60,
          title: 'Watch it for a minute',
          text: 'Don’t fight it. Just notice whether it grows, moves or fades.',
        },
        {
          type: 'choice',
          title: 'What were you looking for?',
          text: 'If the phone is still the answer, pick it up. Now it is a choice.',
          options: ['Rest', 'Company', 'Something new', 'A way out of a task'],
        },
        {
          type: 'plan',
          title: 'Your plan for next time',
          text: '',
          when: 'my hand reaches for the phone',
          then: 'wait a minute and ask what I need',
        },
      ],
      evidence:
        'Smokers who learned to watch a craving did not feel it less than the others did. But they smoked less over the following week. The study was about cigarettes. Applying it to phones is our own step.',
    },
    yes: {
      title: 'Saying yes when you mean no',
      hook: 'Prepare the pause now. You won’t invent it on the spot.',
      steps: [
        {
          type: 'input',
          title: 'Who is hardest to refuse?',
          text: 'A person or a situation. The first one that came to mind.',
          label: 'It is hardest with',
        },
        {
          type: 'input',
          title: 'What does that yes cost?',
          text: 'Be specific: an evening, some sleep, a promise to someone else.',
          label: 'It costs me',
        },
        {
          type: 'choice',
          title: 'Choose your pause',
          text: 'It is neither yes nor no. It buys you time.',
          options: ['“Let me check and come back to you”', '“I can’t answer right now”', '“Give me until tomorrow”'],
        },
        {
          type: 'text',
          title: 'Say it out loud, twice',
          text: 'The first time it sounds strange. The second time it sounds like you.',
        },
        {
          type: 'plan',
          title: 'Your plan for next time',
          text: '',
          when: 'someone asks me for something',
          then: 'say: let me check and come back to you',
        },
      ],
      evidence:
        'A review of 94 tests found that plans of the form “when X happens, I will do Y” help people do what they meant to do. That is why every lesson here ends with one.',
    },
    mistake: {
      title: 'After a mistake',
      hook: 'Shame is loud. Let’s hear if it has anything useful to say.',
      steps: [
        {
          type: 'input',
          title: 'What happened?',
          text: 'Only what a camera would have recorded.',
          label: 'What happened',
        },
        {
          type: 'input',
          title: 'What would you tell a friend?',
          text: 'Same mistake, but made by someone you like. Write what you would say to them.',
          label: 'I would say',
        },
        {
          type: 'input',
          title: 'What is still in your hands?',
          text: 'Apologise, correct it, warn someone, get some sleep.',
          label: 'I can still',
        },
        {
          type: 'choice',
          title: 'When will you do it?',
          text: 'Pick the nearest honest answer.',
          options: ['Now', 'Later today', 'Tomorrow morning'],
        },
        {
          type: 'plan',
          title: 'Your plan for next time',
          text: '',
          when: 'I start replaying a mistake',
          then: 'do the next useful thing',
        },
      ],
      evidence:
        'In four experiments, people who treated their own failure with understanding were then more motivated to improve. In one of them they studied longer after failing a test. These were short experiments, not years of life.',
    },
  },
};
