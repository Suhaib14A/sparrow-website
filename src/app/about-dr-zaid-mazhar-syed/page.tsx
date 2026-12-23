import Image from "next/image";
import Link from "next/link";
import { BookButton } from "@/components/Actions";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/config/clinic";
import { getService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

const path = "/about-dr-zaid-mazhar-syed/";

export const metadata = pageMeta({
  title: `About ${clinic.doctor}, Surgeon in Lakdikapul, Hyderabad | ${clinic.name}`,
  description: `Qualifications, robotic fellowship and focus areas of ${clinic.doctor}, robotic HPB (Gastro) and laparoscopic surgeon at ${clinic.name}, Hyderabad.`,
  path,
});

const focus = [
  "liver-pancreas-bile-duct",
  "gastrointestinal-surgery",
  "robotic-and-keyhole-surgery",
  "hernia-surgery",
  "gallbladder-surgery",
  "cancer-surgery",
].map(getService);

export default function About() {
  return (
    <>
      <PageHero crumbs={[{ name: "About the doctor", path }]} title={clinic.doctor} intro={clinic.title} />
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[400px_1fr] lg:gap-[72px] lg:py-20">
        <Image
          src="/drzaid.webp"
          alt={`Portrait of ${clinic.doctor}`}
          width={880}
          height={1100}
          priority
          className="aspect-[4/5] w-full max-w-[400px] self-start rounded-t-full rounded-b-[28px] object-cover object-top lg:sticky lg:top-8"
        />
        <div className="flex flex-col gap-12">
          <section className="flex flex-col gap-4">
            <h2 className="text-3xl">About</h2>
            <p>
              {clinic.doctor} is a surgeon at {clinic.name} in Lakdikapul, Hyderabad. The practice covers general
              surgery and surgery of the liver, pancreas, bile duct and digestive system, using open, laparoscopic
              (keyhole) and robotic methods.
            </p>
            <p>
              At a consultation, you can talk through your symptoms, reports and choices. Not every problem needs an
              operation, and you are welcome to bring a family member and your questions.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-3xl">Qualifications</h2>
            <ul className="card divide-line divide-y px-7">
              {clinic.qualifications.map((q) => (
                <li key={q} className="text-ink py-4 font-bold">{q}</li>
              ))}
              <li className="py-4"><strong className="text-ink">Experience:</strong> {clinic.experience}</li>
            </ul>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-3xl">Robotic fellowship</h2>
            <p>
              The FALS-HPB fellowship is in robotic surgery. HPB stands for hepato-pancreato-biliary, which means the
              liver, pancreas and bile ducts. In robotic surgery, the surgeon controls fine tools from a console. The
              robot does not act by itself.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-3xl">Focus areas</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {focus.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} prefetch={false} className="card lift text-ink flex h-full min-h-16 items-center px-6 py-4 leading-snug font-bold no-underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <BookButton className="btn-main self-start" />
        </div>
      </div>
    </>
  );
}
