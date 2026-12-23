import Link from "next/link";
import Image from "next/image";
import { BookButton, CallButton, WhatsAppButton } from "@/components/Actions";
import { Icon } from "@/components/Icon";
import { MapEmbed } from "@/components/MapEmbed";
import { Testimonials } from "@/components/Testimonials";
import { address, clinic, links } from "@/config/clinic";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `Laparoscopic and Robotic Surgeon in Lakdikapul, Hyderabad | ${clinic.doctor}`,
  description: `${clinic.name} is the practice of ${clinic.doctor}, a robotic and laparoscopic surgeon in Lakdikapul, Hyderabad. Book a clinic or video visit.`,
  path: "/",
});

const featured = getService("robotic-and-keyhole-surgery");
const main = [
  "hernia-surgery",
  "gallbladder-surgery",
  "liver-pancreas-bile-duct",
  "piles-fissure-fistula",
  "appendix-surgery",
  "varicose-veins-laser-treatment",
].map(getService);

const facts = [
  { icon: "clock", label: "Hours", value: clinic.hours.replace(", ", "\n"), href: null },
  { icon: "pin", label: "Address", value: address, href: links.directions },
  { icon: "phone", label: "Phone", value: clinic.phone, href: links.call },
] as const;

const visits = [
  { icon: "clinic", name: "Clinic visit", line: "Visit the clinic at Lakdikapul" },
  { icon: "video", name: "Online consultation", line: "Video consultation from home" },
] as const;

export default function Home() {
  return (
    <>
      <section className="bg-mist relative overflow-hidden">
        <div aria-hidden="true" className="border-line-deep absolute -top-52 -right-36 size-[620px] rounded-full border" />
        <div aria-hidden="true" className="bg-mist-deep absolute right-32 -bottom-44 hidden size-[420px] rounded-full lg:block" />
        <div className="wrap relative grid items-center gap-12 pt-8 pb-28 lg:gap-12 xl:grid-cols-[1.4fr_1fr] lg:grid-cols-[1.2fr_1fr] lg:pt-12 lg:pb-32">
          <div className="flex flex-col items-start gap-6">
            <p className="border-line text-teal flex items-center gap-2.5 rounded-full border bg-white px-4 py-1.5 text-[15px] font-bold">
              <span aria-hidden="true" className="bg-teal size-2 rounded-full" />
              Lakdikapul, Hyderabad
            </p>
            <h1 className="text-5xl leading-[1.02] tracking-tight sm:text-7xl lg:text-[76px]">{clinic.name}</h1>
            <p className="max-w-[44ch] text-xl leading-normal sm:text-[23px]">
              Keyhole and robotic surgery with <strong className="text-teal">{clinic.doctor}</strong>, {clinic.title}.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
              <BookButton />
              <WhatsAppButton />
              <CallButton />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
                        <Image
              src="/drzaid.webp"
              alt={`Portrait of ${clinic.doctor}`}
              width={880}
              height={1100}
              priority
              className="aspect-[4/5] w-full rounded-t-full rounded-b-[28px] object-cover object-top"
            />
            <div className="shadow-card absolute inset-x-4 bottom-4 rounded-2xl bg-white px-5 py-4 leading-snug lg:right-auto lg:bottom-9 lg:-left-12">
              <p className="text-ink font-black">{clinic.doctor}</p>
              <p className="text-muted text-base">MBBS, MS, FMAS, FALS-HPB</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap relative -mt-16">
        <dl className="shadow-card grid rounded-3xl bg-white md:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="border-mist relative border-b p-6 pl-[88px] last:border-0 md:border-r md:border-b-0 lg:p-8 lg:pl-24">
              <dt className="text-muted text-[15px] font-bold tracking-wider uppercase">
                <span className="bg-mist text-teal absolute top-6 left-6 flex size-12 items-center justify-center rounded-2xl lg:top-8 lg:left-8">
                  <Icon name={fact.icon} />
                </span>
                {fact.label}
              </dt>
              <dd className="text-ink font-bold whitespace-pre-line">
                {fact.href ? (
                  <a href={fact.href} className="hover:text-teal">
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="wrap pt-20 pb-12 lg:pt-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">What we treat</p>
            <h2 className="h-section">Surgical care, from common to complex</h2>
          </div>
          <Link href="/services/" prefetch={false} className="link flex min-h-11 items-center gap-2">
            See all 16 services <Icon name="arrow" size={18} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href={`/services/${featured.slug}/`}
            prefetch={false}
            className="group bg-ink text-foam lift flex flex-col justify-between gap-8 rounded-3xl p-8 no-underline sm:row-span-2 lg:min-h-96"
          >
            <Icon name="scope" size={52} className="text-mint" />
            <span className="flex flex-col gap-3">
              <span className="text-[28px] leading-tight font-black text-white">{featured.name}</span>
              <span className="text-ink bg-mint flex size-11 items-center justify-center self-end rounded-full transition-transform group-hover:translate-x-1">
                <Icon name="arrow" size={20} />
              </span>
            </span>
          </Link>
          {main.map((service, i) => (
            <Link key={service.slug} href={`/services/${service.slug}/`} prefetch={false} className="group card lift flex min-h-48 flex-col gap-1.5 p-7 no-underline">
              <span className="text-teal text-[15px] font-bold">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-ink text-[22px] leading-tight font-black">{service.name}</span>
              <span className="bg-mist text-teal mt-auto flex size-11 items-center justify-center self-end rounded-full transition-transform group-hover:translate-x-1">
                <Icon name="arrow" size={20} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pt-8 pb-20 lg:pb-24" aria-label="Ways to book">
        <div className="grid gap-4 lg:grid-cols-2">
          {visits.map((visit) => (
            <Link key={visit.name} href="/book/" prefetch={false} className="bg-mist lift flex items-center gap-5 rounded-3xl p-7 text-body no-underline">
              <span className="text-teal flex size-16 shrink-0 items-center justify-center rounded-full bg-white">
                <Icon name={visit.icon} size={30} />
              </span>
              <span>
                <span className="text-ink block text-[23px] leading-tight font-black">{visit.name}</span>
                {visit.line}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ink text-foam relative overflow-hidden">
        <div aria-hidden="true" className="absolute -bottom-64 -left-44 size-[560px] rounded-full border border-[#285a5c]" />
        <div className="wrap relative grid items-center gap-12 py-20 lg:grid-cols-[460px_1fr] lg:gap-[72px] lg:py-26">
          <div className="flex aspect-square w-full max-w-[460px] items-center justify-center rounded-[28px] border-2 border-dashed border-[#4e8587] bg-[#1a4749] p-6 text-center text-base font-bold text-[#b7dada]">
            <Image
              src="/drzaid.webp"
              alt={`Portrait of ${clinic.doctor}`}
              width={880}
              height={1100}
              priority
              className="aspect-[4/5] w-full rounded-[20px] object-cover"
            />          </div>
          <div className="flex flex-col items-start gap-5">
            <p className="eyebrow text-mint">Your surgeon</p>
            <h2 className="h-section text-white">{clinic.doctor}</h2>
            <p className="text-xl text-white">{clinic.title}</p>
            <p>
              {clinic.doctor} treats conditions of the liver, pancreas, bile duct and gut, and common problems such as
              hernia and gallbladder stones. Keyhole and robotic methods are used where they suit the patient.
              Experience: {clinic.experience}.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {clinic.qualifications.map((q) => (
                <li key={q} className="rounded-full border border-[#3f7476] px-4 py-1.5 text-base text-white">{q}</li>
              ))}
            </ul>
            <Link href="/about-dr-zaid-mazhar-syed/" prefetch={false} className="btn btn-light">
              About the doctor <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="wrap grid items-center gap-10 py-20 lg:grid-cols-2 lg:py-26">
        <div className="flex flex-col items-start gap-5">
          <p className="eyebrow">Visit us</p>
          <h2 className="h-section">Find the clinic</h2>
          <p className="text-ink text-xl">{clinic.name}, {address}</p>
          <p>
            <strong className="text-ink">Hours:</strong> {clinic.hours}
            <br />
            <strong className="text-ink">Phone:</strong> {clinic.phone}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={links.directions} className="btn btn-main">Get directions</a>
            <a href={links.reviews} className="btn btn-light">Read our Google reviews</a>
          </div>
        </div>
        <MapEmbed />
      </section>
    </>
  );
}
