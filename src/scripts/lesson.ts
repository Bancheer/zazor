function initTimer(timer: HTMLElement, doneText: string): void {
  const output = timer.querySelector<HTMLElement>('[data-seconds]');
  const button = timer.querySelector<HTMLButtonElement>('[data-timer-start]');
  const status = timer.querySelector<HTMLElement>('[data-timer-status]');
  const duration = Number(timer.dataset.timer);
  if (!output || !button || !status) return;

  button.addEventListener('click', () => {
    const endsAt = performance.now() + duration * 1000;
    button.hidden = true;
    status.textContent = '';

    const interval = window.setInterval(() => {
      const seconds = Math.max(Math.ceil((endsAt - performance.now()) / 1000), 0);
      output.textContent = String(seconds);
      if (seconds > 0) return;
      window.clearInterval(interval);
      status.textContent = doneText;
    }, 200);
  });
}

function initPlan(plan: HTMLElement, copiedText: string, failedText: string): void {
  const when = plan.querySelector<HTMLTextAreaElement>('[data-plan-when]');
  const then = plan.querySelector<HTMLTextAreaElement>('[data-plan-then]');
  const button = plan.querySelector<HTMLButtonElement>('[data-copy]');
  const status = plan.querySelector<HTMLElement>('[data-copy-status]');
  if (!when || !then || !button || !status) return;

  button.addEventListener('click', async () => {
    const { when: whenLabel, then: thenLabel } = button.dataset;
    const thenText = thenLabel === 'Я' ? 'я' : thenLabel;
    try {
      await navigator.clipboard.writeText(
        `${whenLabel} ${when.value.trim()}, ${thenText} ${then.value.trim()}.`,
      );
      status.textContent = copiedText;
    } catch {
      status.textContent = failedText;
    }
  });
}

export function initLesson(player: HTMLElement): void {
  const { copied = '', copyFailed = '', timerDone = '' } = player.dataset;
  const steps = [...player.querySelectorAll<HTMLElement>('[data-step]')];
  const progress = player.querySelector<HTMLElement>('[data-progress]');
  const controls = player.querySelector<HTMLElement>('[data-controls]');
  const back = player.querySelector<HTMLButtonElement>('[data-back]');
  const next = player.querySelector<HTMLButtonElement>('[data-next]');
  const nextLesson = player.querySelector<HTMLElement>('[data-next-lesson]');
  if (!progress || !controls || !back || !next || !nextLesson) return;

  let current = 0;

  const show = (index: number, shouldFocus: boolean) => {
    current = index;
    const isLast = index === steps.length - 1;
    steps.forEach((step, stepIndex) => {
      step.hidden = stepIndex !== index;
    });
    progress.style.setProperty('--done', String((index + 1) / steps.length));
    back.disabled = index === 0;
    next.hidden = isLast;
    nextLesson.hidden = !isLast;
    if (!shouldFocus) return;
    window.scrollTo({ top: 0 });
    steps[index].querySelector('h2')?.focus({ preventScroll: true });
  };

  player.querySelectorAll<HTMLElement>('[data-timer]').forEach((timer) => initTimer(timer, timerDone));
  player
    .querySelectorAll<HTMLElement>('[data-plan]')
    .forEach((plan) => initPlan(plan, copied, copyFailed));

  back.addEventListener('click', () => show(current - 1, true));
  next.addEventListener('click', () => show(current + 1, true));

  player.classList.add('is-enhanced');
  controls.hidden = false;
  show(0, false);
}
