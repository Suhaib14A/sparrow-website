import Link from "next/link";
import { BookButton, CallButton, WhatsAppButton } from "@/components/Actions";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/config/clinic";
import { disclaimer, getService, services } from "@/data/services";
import { faqSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  return pageMeta({
    title: `${service.titleName ?? service.name} in Lakdikapul, Hyderabad | ${clinic.name}`,
    description: service.meta,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  const sections = [
    service.what,
    { heading: "When to see a surgeon", text: service.when },
    { heading: "What happens at the consultation", text: service.visit },
    service.options,
  ];

  return (
    <>
      <JsonLd data={faqSchema(service.faq)} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services/" },
          { name: service.name, path: `/services/${service.slug}/` },
        ]}
        title={service.name}
        intro={service.short}
      />
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[minmax(0,760px)_1fr] lg:gap-14 lg:py-16">
        <article className="flex flex-col gap-11">
          <p className="card flex gap-4 rounded-[20px] px-6 py-5">
            <Icon name="info" size={26} className="text-teal mt-0.5" />
            {disclaimer}
          </p>
          {sections.map((section, i) => (
            <section key={section.heading} className="flex flex-col gap-3 sm:flex-row sm:gap-5">
              <span aria-hidden="true" className="bg-mist text-teal flex size-11 shrink-0 items-center justify-center rounded-full text-base font-black">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h2 className="text-[28px] leading-snug sm:text-3xl">{section.heading}</h2>
                <p>{section.text}</p>
              </div>
            </section>
          ))}
          <section className="flex flex-col gap-4">
            <h2 className="text-[32px] leading-tight">Common questions</h2>
            {service.faq.map(({ q, a }) => (
              <details key={q} className="card group rounded-[18px] px-6 py-4">
                <summary className="text-ink flex min-h-11 items-center justify-between gap-4 font-bold">
                  {q}
                  <span aria-hidden="true" className="bg-mist text-teal flex size-8 shrink-0 items-center justify-center rounded-full text-2xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-2">{a}</p>
              </details>
            ))}
          </section>
          <section className="bg-ink text-foam relative flex flex-col items-start gap-4 overflow-hidden rounded-[26px] p-8 sm:p-10">
            <div aria-hidden="true" className="absolute -top-28 -right-20 size-72 rounded-full border border-[#285a5c]" />
            <h2 className="relative text-[28px] leading-tight text-white">Talk to {clinic.doctor}</h2>
            <p className="relative">At the clinic in Lakdikapul, or by video from home.</p>
            <BookButton className="btn-light relative" />
          </section>
        </article>
        <aside className="flex flex-col gap-5 self-start">
          <nav aria-labelledby="related" className="card p-6">
            <h2 id="related" className="eyebrow mb-2">Related services</h2>
            <ul className="flex flex-col">
              {service.related.map(getService).map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/services/${r.slug}/`}
                    prefetch={false}
                    className="text-ink hover:bg-mist -mx-3 flex min-h-13 items-center justify-between gap-3 rounded-xl px-3 py-2 leading-snug font-bold no-underline"
                  >
                    {r.name}
                    <Icon name="arrow" size={18} className="text-teal" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <section className="bg-mist flex flex-col items-start gap-3 rounded-3xl p-6">
            <h2 className="text-xl">Questions before booking?</h2>
            <WhatsAppButton />
            <CallButton />
          </section>
        </aside>
      </div>
    </>
  );
}
