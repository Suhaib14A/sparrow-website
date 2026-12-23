/**
 * Words from the clinic's Google reviews, copied exactly and shown without
 * names. Leave out anything that could identify the patient. An empty review
 * stays hidden, and with none filled in the section only links to Google.
 */
const reviews: string[] = [
  "Truly amazing doctor take such good care. Very kind and gentle with patients. Very humble and professional",
  "Dr. Zaid Mazhar Syed is amazing! I’ve seen him in the past and always found him very professional, patient, and attentive. He listens carefully, explains things clearly, and makes you feel at ease no matter the situation.",
  "Thank you for being a guiding light in a dark time. Your kindness, empathy, and expertise make you an extraordinary doctor.",
  "Very Professional & Humble Team of Well Qualified Doctors .... One stop solution for all your Healthcare Needs !!!",
];

export const testimonials = reviews.filter((review) => review.trim() !== "");
