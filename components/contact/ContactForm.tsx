/**
 * Contact Form
 * Sent through Netlify Forms, like the old site's contact form, so messages keep reaching
 * the same inbox, and to the leads inbox (lib/inbound.ts) for the "Avni website leads"
 * Google Sheet. Netlify finds the form from public/__forms.html when the site deploys;
 * keep the field names there in step with this form. Netlify Forms only work on Netlify.
 */

'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import { CheckCircle2 } from 'lucide-react';
import { sendInbound } from '@/lib/inbound';

const FORM_NAME = 'contact';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const inputClass = 'w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-noto text-sm transition-colors focus:outline-none focus:border-[#419372]';
const labelClass = 'block font-anek font-semibold text-sm text-[#0b2540] mb-2';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // "Get a Quote" on the Pricing page links here as /contact?quote=<add-on>
  useEffect(() => {
    const quoteFor = new URLSearchParams(window.location.search).get('quote');
    if (quoteFor && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `I'd like a quote for ${quoteFor}.\n\nAbout our programme: `;
    }
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    // A filled spam trap means a bot: skip the inbound copy, let Netlify's filter handle the rest
    const toInbound = field('bot-field')
      ? Promise.resolve(false)
      : sendInbound({
          type: 'contact',
          name: field('name'),
          email: field('email'),
          phone: field('phone'),
          organisation: field('organisation'),
          message: field('message'),
          newsletter: data.get('newsletter') === 'yes',
        });
    const toNetlify = fetch('/__forms.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
    }).then((response) => response.ok, () => false);
    // Sent if either copy got through
    const [netlifyOk, inboundOk] = await Promise.all([toNetlify, toInbound]);
    if (netlifyOk || inboundOk) {
      form.reset();
      setStatus('sent');
      track('contact_form_sent');
    } else {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className="text-center py-12">
        <CheckCircle2 size={48} className="mx-auto text-[#419372] mb-4" />
        <h3 className="font-anek font-bold text-2xl text-[#0b2540] mb-2">Thank you!</h3>
        <p className="font-noto text-base text-[#475467]">We&apos;ve received your message and will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form name={FORM_NAME} onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="form-name" value={FORM_NAME} />
      {/* Spam trap: hidden from people, bots fill it in */}
      <p className="hidden">
        <label>Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name *</label>
          <input id="contact-name" name="name" type="text" required className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>Email *</label>
          <input id="contact-email" name="email" type="email" required className={inputClass} placeholder="you@organisation.org" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className={labelClass}>Phone / WhatsApp</label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="+91 98765 43210" />
        </div>
        <div>
          <label htmlFor="contact-organisation" className={labelClass}>Organisation</label>
          <input id="contact-organisation" name="organisation" type="text" className={inputClass} placeholder="Your NGO or organisation" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>Message *</label>
        <textarea ref={messageRef} id="contact-message" name="message" required rows={6} maxLength={6000} className={inputClass} placeholder="Tell us about your programme and how we can help" />
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input type="checkbox" name="newsletter" value="yes" className="mt-1 w-4 h-4 accent-[#419372]" />
        <span className="font-noto text-sm text-[#475467]">Send me occasional Avni news: releases, events and stories from the field.</span>
      </label>

      {status === 'error' && (
        <p className="font-noto text-sm text-red-600">
          Sorry, your message couldn&apos;t be sent. Please try again, or email us at{' '}
          <a href="mailto:avnipartnerships@samanvayfoundation.org" className="underline">avnipartnerships@samanvayfoundation.org</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full md:w-auto px-10 py-3.5 bg-[#419372] text-white font-anek font-semibold text-base rounded-full hover:bg-[#357a5e] transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  );
}
