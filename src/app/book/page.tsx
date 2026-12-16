import { CallButton, WhatsAppButton } from "@/components/Actions";
import { BookingChooser } from "@/components/BookingChooser";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/config/clinic";
import { pageMeta } from "@/lib/seo";

const path = "/book/";

export const metadata = pageMeta({
  title: `Book an Appointment in Lakdikapul, Hyderabad | ${clinic.name}`,
  description: `Book a clinic visit at Lakdikapul or an online video consultation with ${clinic.doctor}. Choose a visit type to see open times.`,
  path,
});

export default function Book() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book an appointment", path }]}
        title="Book an appointment"
        intro={`Choose how you would like to see ${clinic.doctor}. The calendar opens below.`}
        className="max-w-[1040px] pb-36 lg:pb-40"
      />
      <div className="wrap relative -mt-24 flex max-w-[1040px] flex-col gap-8 pb-20">
        <BookingChooser onlineNote={`Online consultations are for ${clinic.onlineCases}.`} />
        <noscript>
          <p>The calendar needs JavaScript. Please book by WhatsApp or phone instead.</p>
        </noscript>
        <section className="bg-ink text-foam flex flex-wrap items-center justify-between gap-5 rounded-[26px] p-8">
          <div>
            <h2 className="text-2xl text-white">Prefer not to book online?</h2>
            <p>Message us or call, and we will find a time with you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton />
            <CallButton />
          </div>
        </section>
      </div>
    </>
  );
}
