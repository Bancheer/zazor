const PHONE_PATTERN = /^\+?[\d\s().-]+$/;
const MESSENGER_PATTERN = /(^|\s|\/)@?[a-z][a-z0-9_.]{3,}$/i;

export function isValidContact(value: string): boolean {
  const contact = value.trim();
  if (PHONE_PATTERN.test(contact)) {
    const digits = contact.replace(/\D/g, '').length;
    return digits >= 8 && digits <= 15;
  }
  return MESSENGER_PATTERN.test(contact);
}

export function initContactForm(form: HTMLFormElement): void {
  const email = form.dataset.email ?? '';
  const status = form.querySelector<HTMLElement>('[data-status]');
  const field = <T extends HTMLElement>(name: string) => form.elements.namedItem(name) as unknown as T;
  const name = field<HTMLInputElement>('name');
  const contact = field<HTMLInputElement>('contact');
  const topic = field<HTMLSelectElement>('topic');
  const message = field<HTMLTextAreaElement>('message');
  const age = field<HTMLInputElement>('age');
  let prefilledMessage = '';

  const setStatus = (text: string) => {
    if (status) status.textContent = text;
  };

  const getError = (input: HTMLElement): string => {
    switch (input) {
      case name:
        return name.value.trim() ? '' : 'Укажите, как к вам обращаться';
      case contact:
        if (!contact.value.trim()) return 'Укажите телефон или имя в мессенджере';
        return isValidContact(contact.value)
          ? ''
          : 'Проверьте контакт. Например: +421 900 000 000 или @username';
      case message:
        return message.value.trim() ? '' : 'Напишите ваш вопрос';
      case age:
        return age.checked ? '' : 'Подтвердите, что вам исполнилось 18 лет';
      default:
        return '';
    }
  };

  const validate = (input: HTMLElement): boolean => {
    const error = getError(input);
    const output = document.getElementById(`${input.id}-error`);
    input.setAttribute('aria-invalid', String(Boolean(error)));
    if (output) output.textContent = error;
    return !error;
  };

  const fields = [name, contact, message, age];
  form.noValidate = true;

  fields.forEach((input) => {
    input.addEventListener(input === age ? 'change' : 'input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validate(input);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((input) => !validate(input));
    if (invalid.length > 0) {
      setStatus('');
      invalid[0].focus();
      return;
    }

    const topicLabel = topic.selectedOptions[0]?.text ?? '';
    const body = [
      message.value.trim(),
      '',
      `Имя: ${name.value.trim()}`,
      `Телефон или мессенджер: ${contact.value.trim()}`,
      'Возраст 18+ подтверждён',
    ].join('\r\n');
    const params = `subject=${encodeURIComponent(`Вопрос: ${topicLabel}`)}&body=${encodeURIComponent(body)}`;

    setStatus(
      `Письмо ещё не отправлено: отправьте его из своей почтовой программы. Если она не открылась, скопируйте адрес ${email}.`,
    );
    window.location.href = `mailto:${email}?${params}`;
  });

  form.querySelector('[data-copy-email]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(`Адрес ${email} скопирован`);
    } catch {
      setStatus(`Скопируйте адрес вручную: ${email}`);
    }
  });

  document.addEventListener('click', (event) => {
    const trigger = (event.target as HTMLElement).closest<HTMLElement>('a[data-topic]');
    if (!trigger) return;
    topic.value = trigger.dataset.topic ?? 'general';
    if (!message.value.trim() || message.value === prefilledMessage) {
      prefilledMessage = trigger.dataset.message ?? '';
      message.value = prefilledMessage;
    }
    requestAnimationFrame(() => name.focus({ preventScroll: true }));
  });
}
