import { PageHero } from "@/components/PageHero";
import { address, clinic } from "@/config/clinic";
import { pageMeta } from "@/lib/seo";

const path = "/privacy-policy/";

export const metadata = pageMeta({
  title: `Privacy Policy | ${clinic.name}, Lakdikapul, Hyderabad`,
  description: `How ${clinic.name} handles your name, phone number and appointment details, and how to ask about your data.`,
  path,
});

export default function Privacy() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Privacy policy", path }]}
        title="Privacy policy"
        intro="What we collect when you book, who handles it, and how to ask about it."
      />
      <div className="wrap max-w-[860px] py-16 lg:py-20 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-[28px] [&_h2:first-child]:mt-0 [&_p+p]:mt-4">
        <h2>This website</h2>
        <p>
          This website only shows information. It has no accounts and no forms of its own, and we do not place tracking
          cookies on it.
        </p>
        <h2>What we collect when you book</h2>
        <p>
          Bookings are made through Cal.com and WhatsApp. We collect only your name, phone number, appointment time and
          type of visit. We use them to arrange your appointment and to contact you about it.
        </p>
        <h2>What we do not ask for</h2>
        <p>
          We do not ask for symptoms or medical history online. Please do not send them through the booking page or
          WhatsApp. Share them with the doctor at your consultation.
        </p>
        <h2>Who handles your details</h2>
        <p>
          Online booking details are handled by Cal.com. Read the{" "}
          <a className="link" href="https://cal.com/privacy">Cal.com privacy policy</a>. The booking calendar loads from
          Cal.com only after you choose a visit type.
        </p>
        <p>
          If you message us on WhatsApp, WhatsApp handles your messages under the{" "}
          <a className="link" href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy policy</a>.
        </p>
        <p>
          The map on our home and contact pages comes from Google Maps. Google may receive details such as your IP
          address when the map loads. Read the{" "}
          <a className="link" href="https://policies.google.com/privacy">Google privacy policy</a>.
        </p>
        <h2>Your rights</h2>
        <p>
          India has a data protection law, the Digital Personal Data Protection Act, 2023. You can ask us what details
          we hold about you, and ask us to correct or delete them.
        </p>
        <h2>Contact for data requests</h2>
        <p>
          {clinic.name}, {address}
          <br />
          {clinic.dataContact}
        </p>
      </div>
    </>
  );
}
