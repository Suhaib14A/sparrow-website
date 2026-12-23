/**
 * The only place for clinic facts. Every page, the footer and the structured
 * data read from here, so name, address and phone always match.
 * Values in [SQUARE BRACKETS] still need filling in.
 */
// Vercel gives the site's main address while it builds: the vercel.app one, or
// your own domain once it is connected. Other hosts need the address typed here.
const vercelAddress = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const clinic = {
  /** Live address of the site, with no slash at the end. */
  siteUrl: vercelAddress ? `https://${vercelAddress}` : "https://sparrow-clinic.suhaib123.workers.dev",
  name: "Sparrow Clinic",
  doctor: "Dr. Zaid Mazhar Syed",
  title: "Robotic HPB (Gastro) and Laparoscopic Surgeon",
  qualifications: [
    "MBBS",
    "MS (General Surgery, Osmania Medical College)",
    "FMAS",
    "FALS-HPB (Robotic fellowship)",
  ],
  experience: "6 years",
  street: "Shanti Nagar Rd, AC Guards, Lakdikapul",
  city: "Hyderabad",
  state: "Telangana",
  pinCode: "500028",
  /** Shown as written. The call link is made from its digits. */
  phone: "+91 99636 31132",
  /** With country code, for example +91 00000 00000. */
  whatsapp: "+91 93988 93028",
  whatsappMessage: "Hello, I would like to book an appointment",
  hours: "Monday to Saturday, 5 PM to 8 PM",
  /** The same hours for search engines, for example ["Mo-Sa 09:00-17:00"]. */
  hoursSchema: ["Mo-Sa 17:00-20:00"] as string[],
  reviewsUrl: "https://maps.app.goo.gl/voGrWgAu557vn5U76",
  emergencyNumber: "112",
  latitude: "17.400246",
  longitude: "78.4569859",
  /** The clinic's own Google Maps listing, so directions open Sparrow Clinic and not just the road. */
  googlePlaceId: "ChIJ_5jXZWOXyzsRSvAAu8utpnc",
  landmarks: "Near Shanti Nagar Garden Park.",
  parking: "Parking is available in front of the clinic.",
  dataContact: "Phone: +91 99636 31132",
  /** Official profile addresses, for search engines. The clinic's and the doctor's are kept apart. */
  sameAs: ["https://www.instagram.com/sparrowclinichyd/"] as string[],
  /** Codes from Google Search Console and Bing Webmaster Tools ("HTML tag" method). Leave empty if unused. */
  googleVerification: "",
  bingVerification: "",
  doctorSameAs: ["https://www.instagram.com/drzaidsurgeon/"] as string[],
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
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${clinic.name}, ${address}`)}&destination_place_id=${clinic.googlePlaceId}`,
  mapEmbed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.240315769764!2d78.45441097515541!3d17.400251102434776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb976365d798ff%3A0x77a6adcbbb00f04a!2sSPARROW%20CLINIC!5e0!3m2!1sen!2sin!4v1797989750879!5m2!1sen!2sin`,
};
