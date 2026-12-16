/**
 * The only place for clinic facts. Every page, the footer and the structured
 * data read from here, so name, address and phone always match.
 * Values in [SQUARE BRACKETS] still need filling in.
 */
export const clinic = {
  /** Live address of the site, with no slash at the end. */
  siteUrl: "https://sparrow-clinic.example",
  name: "Sparrow Clinic",
  doctor: "Dr. Zaid Mazhar Syed",
  title: "Robotic HPB (Gastro) and Laparoscopic Surgeon",
  qualifications: [
    "MBBS",
    "MS (General Surgery, Osmania Medical College)",
    "FMAS",
    "FALS-HPB (Robotic fellowship)",
  ],
  experience: "[YEARS]",
  street: "Shanti Nagar Rd, AC Guards, Lakdikapul",
  city: "Hyderabad",
  state: "Telangana",
  pinCode: "[ADD PIN CODE]",
  /** Shown as written. The call link is made from its digits. */
  phone: "+91 99636 31132",
  /** With country code, for example +91 00000 00000. */
  whatsapp: "+91 93988 93028",
  whatsappMessage: "Hello, I would like to book an appointment",
  hours: "Monday to Saturday, 5 PM to 8 PM",
  /** The same hours for search engines, for example ["Mo-Sa 09:00-17:00"]. */
  hoursSchema: ["Mo-Sa 17:00-20:00"] as string[],
  reviewsUrl: "[GOOGLE REVIEWS URL]",
  emergencyNumber: "[EMERGENCY NUMBER]",
  latitude: "[ADD LAT]",
  longitude: "[ADD LONG]",
  onlineCases: "[WHICH CASES, TO BE FILLED]",
  landmarks: "[LANDMARKS NEAR THE CLINIC]",
  parking: "[PARKING DIRECTIONS]",
  dataContact: "[EMAIL OR PHONE FOR DATA REQUESTS]",
  /** Google Business, Instagram and other official profile addresses. */
  sameAs: [] as string[],
};

export const address = `${clinic.street}, ${clinic.city} ${clinic.pinCode}`;

/** False while a value is still a [PLACEHOLDER]. */
export const isFilled = (value: string) => value !== "" && !/\[[A-Z]/.test(value);

const digits = (value: string) => value.replace(/\D/g, "");

// Until a real number or address is filled in, the links lead to the contact
// page instead of breaking.
export const links = {
  call: isFilled(clinic.phone) ? `tel:+${digits(clinic.phone)}` : "/contact/",
  whatsapp: isFilled(clinic.whatsapp)
    ? `https://wa.me/${digits(clinic.whatsapp)}?text=${encodeURIComponent(clinic.whatsappMessage)}`
    : "/contact/",
  reviews: isFilled(clinic.reviewsUrl) ? clinic.reviewsUrl : "/contact/",
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery())}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(mapQuery())}&output=embed`,
};

function mapQuery() {
  if (isFilled(clinic.latitude) && isFilled(clinic.longitude)) {
    return `${clinic.latitude},${clinic.longitude}`;
  }
  return `${clinic.street}, ${clinic.city}`;
}
