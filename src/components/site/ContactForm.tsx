// src/components/site/ContactForm.tsx

'use client';

import { useState, type FormEvent } from 'react';
import { LuCircleAlert, LuCircleCheck, LuLoader, LuSend } from 'react-icons/lu';

type Field = 'name' | 'email' | 'subject' | 'message';
type Errors = Partial<Record<Field, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mirrors the server-side zod schema in /api/contact.
function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter at least 2 characters.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.subject.trim().length < 3) errors.subject = 'Please enter at least 3 characters.';
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.';
  return errors;
}

const inputClass =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-fg-subtle/70 transition-colors outline-none hover:border-line-strong focus:border-brand/60 focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-400/60';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      subject: String(fd.get('subject') ?? ''),
      message: String(fd.get('message') ?? ''),
    };

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0] as Field;
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: String(fd.get('website') ?? '') }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        if (Array.isArray(data.errors)) {
          const serverErrors: Errors = {};
          for (const err of data.errors as { field: string; message: string }[]) {
            serverErrors[err.field as Field] = err.message;
          }
          setErrors(serverErrors);
        }
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again.');
        return;
      }

      form.reset();
      setStatus('success');
      setMessage(data.message || 'Thanks! Your message has been sent.');
    } catch {
      setStatus('error');
      setMessage('Network error. Please check your connection and try again.');
    }
  }

  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-xs text-red-300 light:text-red-600">
        {errors[field]}
      </p>
    ) : null;

  const aria = (field: Field) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form
      onSubmit={handleSubmit}
      onInput={(e) => {
        // Clear a field's error as soon as the visitor edits it.
        const field = (e.target as HTMLInputElement).name as Field;
        if (errors[field]) setErrors(({ [field]: _cleared, ...rest }) => rest);
      }}
      noValidate
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-fg">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" placeholder="Jane Doe" className={inputClass} {...aria('name')} />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" className={inputClass} {...aria('email')} />
          {fieldError('email')}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-fg">
          Subject
        </label>
        <input id="subject" name="subject" type="text" placeholder="What would you like to discuss?" className={inputClass} {...aria('subject')} />
        {fieldError('subject')}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-fg">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell me about your project, goals and timeline…"
          className={`${inputClass} resize-y`}
          {...aria('message')}
        />
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people, tempting for bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="min-h-5 text-sm">
          {status === 'success' && (
            <span className="inline-flex items-center gap-2 text-emerald-300 light:text-emerald-600">
              <LuCircleCheck aria-hidden /> {message}
            </span>
          )}
          {status === 'error' && (
            <span className="inline-flex items-center gap-2 text-red-300 light:text-red-600">
              <LuCircleAlert aria-hidden /> {message}
            </span>
          )}
        </p>
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary shrink-0">
          {status === 'sending' ? (
            <>
              <LuLoader className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send message <LuSend aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
