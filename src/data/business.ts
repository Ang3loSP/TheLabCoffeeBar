export const BUSINESS = {
  name: 'The Lab Coffee Bar',
  address: '3 Satara Rd, Eastcliff, Johannesburg, 2130, South Africa',
  shortAddress: '3 Satara Rd, Eastcliff',
  phone: '010 013 1585',
  phoneHref: 'tel:0100131585',
  whatsappNumber: '27678992565',
  whatsappDisplay: '+27 67 899 2565',
  whatsappHref: 'https://wa.me/27678992565',
  mapsHref:
    'https://maps.google.com/?q=3+Satara+Rd,+Eastcliff,+Johannesburg,+2130,+South+Africa',
  rating: 4.7,
  reviewCount: 136,
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
