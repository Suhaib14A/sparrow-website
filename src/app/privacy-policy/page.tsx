import { PageHero } from "@/components/PageHero";
import { address, clinic } from "@/config/clinic";
import { pageMeta } from "@/lib/seo";

const path = "/privacy-policy/";

export const metadata = pageMeta({
  title: `Privacy Policy | ${clinic.name}, Lakdikapul, Hyderabad`,
  description: `How ${clinic.name} handles your name, contact details and appointment details, and how to ask about your data.`,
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
        <p>Bookings are made through Cal.com and WhatsApp. What we collect depends on how you book.</p>
        <ul className="my-4 list-disc space-y-2 pl-6">
          <li>
            <strong className="text-ink">Our online calendar, for a clinic visit or an online consultation:</strong> your
            name, email address, phone number, the department you choose and your appointment time.
          </li>
          <li>
            <strong className="text-ink">WhatsApp:</strong> your name, phone number, language, type of visit and
            appointment time.
          </li>
        </ul>
        <p>
          The online forms also have an optional notes box, and may ask why you are changing a booking. We receive
          anything you type there. We use these details to arrange your appointment and to contact you about it.
        </p>
        <h2>What we do not ask for</h2>
        <p>
          We do not ask for symptoms or medical history online. Please do not type them in the notes box or send them on
          WhatsApp. Share them with the doctor at your consultation.
        </p>
        <h2>Who handles your details</h2>
        <p>
          Online booking details are handled by Cal.com. Read the{" "}
          <a className="link" href="https://cal.com/privacy">Cal.com privacy policy</a>. The booking calendar loads from
          Cal.com only after you choose a visit type. Online consultations take place on Google Meet.
        </p>
        <p>
          If you message us on WhatsApp, WhatsApp handles your messages under the{" "}
          <a className="link" href="https://www.whatsapp.com/legal/privacy-policy">WhatsApp privacy policy</a>. An
          appointment you book there is also saved in Cal.com. If you need help from a person, our staff may be sent your
          phone number through Telegram so they can contact you.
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
