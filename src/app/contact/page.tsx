import { BookButton, CallButton, WhatsAppButton } from "@/components/Actions";
import { Icon } from "@/components/Icon";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { address, clinic, links } from "@/config/clinic";
import { pageMeta } from "@/lib/seo";

const path = "/contact/";

export const metadata = pageMeta({
  title: `Contact and Directions in Lakdikapul, Hyderabad | ${clinic.name}`,
  description: `Address, phone, WhatsApp, hours, map and parking directions for ${clinic.name}, Shanti Nagar Rd, AC Guards, Lakdikapul, Hyderabad.`,
  path,
});

const details = [
  { icon: "pin", label: "Address", value: address },
  { icon: "phone", label: "Phone", value: clinic.phone },
  { icon: "chat", label: "WhatsApp", value: clinic.whatsapp },
  { icon: "clock", label: "Hours", value: clinic.hours },
] as const;

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", path }]}
        title="Contact the clinic"
        intro="Call, message or visit us in Lakdikapul."
      />
      <div className="wrap flex flex-col gap-14 py-16 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="flex flex-col gap-7">
            <dl className="card divide-line divide-y px-6">
              {details.map((item) => (
                <div key={item.label} className="flex gap-4 py-5">
                  <span className="bg-mist text-teal flex size-12 shrink-0 items-center justify-center rounded-2xl">
                    <Icon name={item.icon} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-muted text-base font-bold">{item.label}</dt>
                    <dd className="text-ink font-bold break-words">{item.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              <BookButton />
              <WhatsAppButton />
              <CallButton />
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <MapEmbed />
            <a href={links.directions} className="link flex min-h-11 items-center self-start">Get directions in Google Maps</a>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <section className="bg-mist rounded-3xl p-8">
            <h2 className="mb-2 text-[26px]">Landmarks</h2>
            <p>{clinic.landmarks}</p>
          </section>
          <section className="bg-mist rounded-3xl p-8">
            <h2 className="mb-2 text-[26px]">Parking</h2>
            <p>{clinic.parking}</p>
          </section>
        </div>
      </div>
    </>
  );
}
