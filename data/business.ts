// ============================================================
// BUSINESS DETAILS — Edit this file to update all site content
// ============================================================

export const BUSINESS = {
  name: 'Bhalotia Rice Mill Consultancy',
  consultantName: 'Mr. Rohit Bhalotia',
  title: 'Rice Mill Machinery Consultant',
  experience: '[XX]',       // e.g. "25"
  location: 'Gondia, Bhandara & Nagpur (Vidarbha), Maharashtra',
  phone: '+91 93268 12355',
  phoneRaw: '919326812355',
  whatsapp: '919326812355',
  email: '[EMAIL]',
  address: '[FULL ADDRESS], Gondia / Bhandara / Nagpur Region, Maharashtra',
  mapsLink: '[GOOGLE MAPS LINK]',
  workingHours: '[HOURS]',  // e.g. "Mon–Sat, 8 AM to 7 PM"
  areasServed: ['Gondia', 'Bhandara', 'Nagpur', 'Tumsar', 'Tirora', 'Sakoli', 'Amgaon', 'Vidarbha'],
  logoFile: null,           // set to '/images/logo.png' once uploaded
}

export const SOCIAL = {
  whatsappBaseUrl: `https://wa.me/${BUSINESS.whatsapp}`,
  whatsappMessage: (subject: string) =>
    `${SOCIAL.whatsappBaseUrl}?text=${encodeURIComponent(
      `Namaste! Mujhe ${subject} ke baare mein baat karni hai. Mera naam: `
    )}`,
}

