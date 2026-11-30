/**
 * Inbound requests
 * Every form on the site (contact, newsletter, sign-up) also sends a copy here: one n8n
 * webhook that adds a row to the bizdev team's Notion database and, when the person agreed
 * to hear from us, adds them to the Mailchimp audience. Demo bookings reach the same flow
 * from Calendly directly. The flow is in integrations/n8n/avni-website-inbound.json.
 */

export const INBOUND_WEBHOOK = 'https://avniproject.app.n8n.cloud/webhook/avni-inbound';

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

/** Sends the request; resolves to whether n8n accepted it. Never throws. */
export async function sendInbound(request: InboundRequest): Promise<boolean> {
  try {
    const response = await fetch(INBOUND_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...request, page: window.location.href }),
      keepalive: true,
    });
    return response.ok;
  } catch {
    return false;
  }
}
