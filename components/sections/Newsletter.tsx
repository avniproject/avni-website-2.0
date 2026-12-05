/**
 * Newsletter
 * Sends the email to the inbound-requests flow (lib/inbound.ts), which adds it to the
 * Mailchimp audience and the bizdev Notion database.
 */

'use client';

import { useState } from 'react';
import { track } from '@/lib/analytics';
import { sendInbound } from '@/lib/inbound';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const ok = await sendInbound({ type: 'newsletter', email: email.trim(), newsletter: true });
    setStatus(ok ? 'sent' : 'error');
    if (ok) track('newsletter_signup');
    if (ok) setEmail('');
  };

  return (
    <section className="py-12 md:py-16 px-4 bg-[#F4F3FC]">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center max-w-[800px] mx-auto">
          <h2 className="font-anek font-bold text-3xl md:text-[40px] leading-tight text-[#0b2540] mb-[16px]">
            Stay Connected With Avni
          </h2>
          <p className="font-noto text-[16px] leading-[24px] text-[#000000] mb-[32px]">
            Get the latest updates, releases, and event news in your inbox.<br className="hidden sm:block" />{" "}
            Join to engage with the growing Avni community.
          </p>
          {status === 'sent' ? (
            <p className="font-noto text-base font-medium text-[#2a7559]">Thank you! You&apos;re on the list.</p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-[16px] justify-center items-center">
              <input
                type="email"
                aria-label="Email"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-[320px] h-[48px] px-[24px] rounded-[48px] border border-[#E0E0E0] bg-white font-noto text-[14px] text-[#000000] placeholder:text-[#999999] focus:outline-none focus:ring-2 focus:ring-[#419372] focus:border-transparent"
                required
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="px-[32px] py-[14px] bg-[#419372] text-white rounded-[48px] font-anek font-semibold text-[16px] leading-[20px] hover:bg-[#357a5e] transition-all disabled:opacity-60"
              >
                {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </form>
          )}
          {status === 'error' && (
            <p className="font-noto text-sm text-red-600 mt-4">Sorry, that didn&apos;t go through. Please try again in a moment.</p>
          )}
        </div>
      </div>
    </section>
  );
}
