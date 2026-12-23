import { BookButton, CallButton, WhatsAppButton } from "@/components/Actions";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/config/clinic";
import { pageMeta } from "@/lib/seo";

const path = "/how-to-book/";

export const metadata = pageMeta({
  title: `How to Book an Appointment in Lakdikapul, Hyderabad | ${clinic.name}`,
  description: `Simple numbered steps to book a visit with ${clinic.doctor} by WhatsApp or by phone. A family member can help you book.`,
  path,
});

const ways = [
  {
    id: "whatsapp",
    title: "Book by WhatsApp",
    steps: [
      "Press the “Chat on WhatsApp” button below.",
      "WhatsApp opens with a short message already written. Press the send arrow.",
      "Wait for our reply. Then choose the type of visit.",
      "Choose a day, then a time that suits you.",
      "Type the patient's name when asked.",
      "Wait for the message that says your appointment is booked. Keep it safe.",
    ],
    button: <WhatsAppButton className="btn-main [&_svg]:text-white" />,
  },
  {
    id: "phone",
    title: "Book by phone",
    steps: [
      `Press the “Call us” button below, or dial ${clinic.phone}.`,
      "Say that you would like an appointment.",
      "Tell us the patient's name and phone number.",
      "Choose a day and time with our staff.",
      "Write down the day and time. Ask us to repeat them if you need to.",
    ],
    button: <CallButton className="btn-main [&_svg]:text-white" />,
  },
];

export default function HowToBook() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "How to book", path }]}
        title="How to book"
        intro="Choose the way that is easiest for you. A family member or friend can do it for you."
      />
      <div className="wrap grid gap-x-10 gap-y-14 py-16 lg:grid-cols-2 lg:py-20">
        {ways.map((way) => (
          <section key={way.id} id={way.id} className="flex flex-col gap-5">
            <h2 className="text-3xl">{way.title}</h2>
            <ol className="flex flex-col gap-3">
              {way.steps.map((step, i) => (
                <li key={step} className="card text-ink flex items-center gap-4 px-5 py-4 leading-normal">
                  <span aria-hidden="true" className="bg-teal flex size-10 shrink-0 items-center justify-center rounded-full text-xl font-black text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="flex">{way.button}</div>
          </section>
        ))}
        <section className="bg-mist flex flex-col items-start gap-4 rounded-3xl p-8 lg:col-span-2">
          <h2 className="text-2xl">Good to know</h2>
          <ul className="flex list-disc flex-col gap-2 pl-6">
            <li>Please do not send your symptoms or reports. Bring your reports to the visit.</li>
            <li>Clinic hours: {clinic.hours}.</li>
            <li>You can also pick a time yourself on this website.</li>
          </ul>
          <BookButton />
        </section>
      </div>
    </>
  );
}
