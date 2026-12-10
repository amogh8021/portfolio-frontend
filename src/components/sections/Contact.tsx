import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../../data/content';

const contactUrl = 'https://portfolio-backend1-u4ay.onrender.com/api/contact';
const fieldClass = 'mt-1.5 w-full rounded-lg border border-paper/30 bg-white/[0.07] px-3 py-2.5 text-paper';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const message = {
      name: String(fields.get('name') ?? '').trim(),
      email: String(fields.get('email') ?? '').trim(),
      message: String(fields.get('message') ?? '').trim(),
    };

    if (!message.name || !message.email || !message.message) {
      setErrorMessage('Enter your name, email, and message.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(contactUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(message),
      });

      if (!response.ok) {
        const problem = await response.json().catch(() => null);
        throw new Error(problem?.message || 'The message could not be sent. Try again or use email.');
      }

      form.reset();
      setStatus('sent');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'The message could not be sent. Try again or use email.');
      setStatus('error');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-forest-dark text-paper">
      <div className="container-px mx-auto grid max-w-[85rem] gap-8 py-11 sm:py-14 md:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="contact-title" className="heading-md">Contact</h2>
          <p className="mt-4 max-w-md leading-relaxed text-paper/85">
            I’m interested in Java backend and full-stack internships and entry-level roles, especially in Noida and Delhi NCR.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-paper">
            <a href={'mailto:' + profile.email} className="inline-flex items-center gap-2 hover:underline"><Mail size={16} aria-hidden /> Email me</a>
            <a href={profile.linkedin} className="inline-flex items-center gap-1.5 hover:underline">LinkedIn <ArrowUpRight size={15} aria-hidden /></a>
          </div>
        </div>
        <form onSubmit={sendMessage} aria-label="Contact Amogh" className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label htmlFor="contact-name" className="text-sm font-medium">
              Name
              <input id="contact-name" name="name" autoComplete="name" required className={fieldClass} />
            </label>
            <label htmlFor="contact-email" className="text-sm font-medium">
              Email
              <input id="contact-email" name="email" type="email" autoComplete="email" required className={fieldClass} />
            </label>
          </div>
          <label htmlFor="contact-message" className="block text-sm font-medium">
            Message
            <textarea id="contact-message" name="message" rows={3} required className={fieldClass} />
          </label>
          <button type="submit" disabled={status === 'sending'} className="rounded-full bg-gold-light px-5 py-2.5 text-sm font-semibold text-ink hover:bg-paper disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && <p role="status" className="text-sm">Message sent.</p>}
          {status === 'error' && <p role="alert" className="text-sm text-gold-light">{errorMessage}</p>}
        </form>
      </div>
    </section>
  );
}
