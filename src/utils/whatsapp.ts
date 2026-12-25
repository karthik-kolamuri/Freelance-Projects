import { STUDIO_CONFIG } from '../data/studioConfig';

export interface EnquiryPayload {
  name?: string;
  phone?: string;
  plan?: string;
  enquiryType?: 'membership' | 'trial' | 'general';
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL using the configurable studio number.
 */
export function buildWhatsAppUrl(payload: EnquiryPayload = {}): string {
  const cleanNumber = STUDIO_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const lines: string[] = [
    `Hi ${STUDIO_CONFIG.brandName} (${STUDIO_CONFIG.locationShort})!`,
  ];

  if (payload.enquiryType === 'trial') {
    lines.push('I would like to book a Free Trial session.');
  } else if (payload.plan) {
    lines.push(`I am interested in the *${payload.plan}* membership plan.`);
  } else {
    lines.push('I would like to enquire about gym memberships and timings.');
  }

  if (payload.name?.trim()) {
    lines.push(`Name: ${payload.name.trim()}`);
  }
  if (payload.phone?.trim()) {
    lines.push(`Phone: ${payload.phone.trim()}`);
  }

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
