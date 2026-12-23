import Link from "next/link";
import { BookButton } from "@/components/Actions";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/config/clinic";
import { services } from "@/data/services";
import { pageMeta } from "@/lib/seo";

const path = "/services/";

export const metadata = pageMeta({
  title: `Surgical Services in Lakdikapul, Hyderabad | ${clinic.name}`,
  description: `Plain-language guides to the conditions and operations covered at ${clinic.name}, from hernia and gallstones to liver and robotic surgery.`,
  path,
});

export default function Services() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path }]}
        title="Services"
        intro="Read about each condition or operation in plain language, and what happens at a consultation."
      />
      <div className="wrap flex flex-col gap-12 py-16 lg:py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}/`} prefetch={false} className="group card lift flex h-full flex-col gap-2 p-7 no-underline">
                <h2 className="text-[22px] leading-tight">{service.name}</h2>
                <span className="text-muted">{service.short}</span>
                <span className="text-teal mt-auto flex items-center gap-2 pt-3 font-bold">
                  Read more
                  <Icon name="arrow" size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <BookButton className="btn-main self-start" />
      </div>
    </>
  );
}
