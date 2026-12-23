import type { Metadata } from "next";
import { address, clinic, isFilled, links } from "@/config/clinic";

export const absolute = (path: string) => `${clinic.siteUrl}${path}`;

/** Title, description, canonical and Open Graph tags for one page. */
export function pageMeta(input: { title: string; description: string; path: string }): Metadata {
  const { title, description, path } = input;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: clinic.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${clinic.name}, ${clinic.doctor}` }],
    },
  };
}

// Unfilled facts are left out, so search engines never read a [PLACEHOLDER].
const when = <T extends object>(ok: boolean, value: T) => (ok ? value : {});

function practice(type: "Physician" | "MedicalClinic", name: string, id: string, sameAs: string[], path: string, picture: string) {
  return {
    "@type": type,
    "@id": absolute(`/#${id}`),
    name,
    url: absolute(path),
    image: absolute(picture),
    medicalSpecialty: "https://schema.org/Surgical",
    hasMap: links.directions,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.street,
      addressLocality: clinic.city,
      addressRegion: clinic.state,
      addressCountry: "IN",
      ...when(isFilled(clinic.pinCode), { postalCode: clinic.pinCode }),
    },
    ...when(isFilled(clinic.phone), { telephone: clinic.phone }),
    ...when(clinic.hoursSchema.length > 0, { openingHours: clinic.hoursSchema }),
    ...when(isFilled(clinic.latitude) && isFilled(clinic.longitude), {
      geo: { "@type": "GeoCoordinates", latitude: clinic.latitude, longitude: clinic.longitude },
    }),
    ...when(sameAs.length > 0, { sameAs }),
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: absolute("/book/") },
    },
  };
}

export const clinicSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": absolute("/#website"), name: clinic.name, url: absolute("/"), inLanguage: "en-IN", publisher: { "@id": absolute("/#clinic") } },
    { ...practice("MedicalClinic", clinic.name, "clinic", clinic.sameAs, "/", "/og.png"), description: `${address}. ${clinic.title}.` .replace(/ \[[^\]]*\]/g, "") },
    { ...practice("Physician", clinic.doctor, "doctor", clinic.doctorSameAs, "/about-dr-zaid-mazhar-syed/", "/drzaid.webp"), description: clinic.title, parentOrganization: { "@id": absolute("/#clinic") } },
  ],
};

export const faqSchema = (faq: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: crumb.name,
    item: absolute(crumb.path),
  })),
});
