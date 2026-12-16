/**
 * Inbound requests
 * Every form on the site (contact, newsletter, sign-up) sends a copy here. It goes to the Apps Script
 * lead inbox, which saves it to the "Avni website leads" Google Sheet and alerts the team. If the inbox
 * fails or takes more than 8 seconds, the same request goes to a backup Google Form, swept into the
 * Sheet nightly. Both carry one id, so a request that reaches both is saved once.
 * The addresses in config/leads.json are written by `npm run google -- run setup`; see integrations/google.
 */

import leads from '@/config/leads.json';

export type InboundType = 'contact' | 'newsletter' | 'signup';

export interface InboundRequest {
  type: InboundType;
  email: string;
  name?: string;
  phone?: string;
  organisation?: string;
  sector?: string;
  country?: string;
  message?: string;
  // true only when the person ticked the box to get Avni news
  newsletter: boolean;
}

/** Sends the request; resolves to whether it was handed over. Never throws. */
export async function sendInbound(request: InboundRequest): Promise<boolean> {
  const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const body = JSON.stringify({ ...request, id, page: window.location.href });
  if (leads.endpoint) {
    try {
      // text/plain keeps this a "simple" request: Apps Script can't answer a CORS pre-check
      const response = await fetch(leads.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body,
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok && (await response.json()).ok) return true;
    } catch {
      // fall through to the backup
    }
  }
  if (leads.backupFormUrl && leads.backupFormEntry) {
    try {
      // no-cors: the reply can't be read, but Google Forms stores the entry
      await fetch(leads.backupFormUrl, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ [leads.backupFormEntry]: body }), keepalive: true });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}
