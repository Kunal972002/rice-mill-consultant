// ============================================================
// BUSINESS DETAILS — Edit this file to update all site content
// ============================================================

export const BUSINESS = {
  name: 'Shri Saibaba Trading Company',
  consultantName: 'Mr. Rohit Bhalotia',
  title: 'Rice Mill Machinery Consultant',
  experience: '30',
  location: 'Gondia, Bhandara, Nagpur & Across Maharashtra',
  phone: '+91 93268 12355',
  phoneRaw: '919326812355',
  whatsapp: '919326812355',
  email: 'shrisaibabatradingcompany123@gmail.com',
  address: 'Manohar Chowk, Agrawal Complex, Fulchur Tola Rd, beside Agrawal Medical, Gondia, Maharashtra 441601',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Manohar+Chowk,+Agrawal+Complex,+Fulchur+Tola+Rd,+Gondia,+Maharashtra+441601',
  workingHours: 'Mon–Sat: 10:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM',
  areasServed: ['Gondia', 'Bhandara', 'Nagpur', 'Vidarbha', 'Across Maharashtra'],
  logoFile: null,           // set to '/images/logo.png' once uploaded
}

export const SOCIAL = {
  whatsappBaseUrl: `https://wa.me/${BUSINESS.whatsapp}`,
  whatsappMessage: (subject: string) =>
    `${SOCIAL.whatsappBaseUrl}?text=${encodeURIComponent(
      `Namaste! Mujhe ${subject} ke baare mein baat karni hai. Mera naam: `
    )}`,
}

