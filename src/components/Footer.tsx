import Image from "next/image";
import Link from "next/link";
import { address, clinic } from "@/config/clinic";
import { Icon } from "./Icon";

const columns = [
  {
    title: "Clinic",
    items: [
      ["/services/", "Services"],
      ["/about-dr-zaid-mazhar-syed/", "About the doctor"],
      ["/contact/", "Contact"],
    ],
  },
  {
    title: "Booking",
    items: [
      ["/book/", "Book an appointment"],
      ["/how-to-book/", "How to book"],
      ["/privacy-policy/", "Privacy policy"],
    ],
  },
];

export function Footer() {
  return (
    <footer>
      <div className="bg-ember-bg border-ember-line border-y">
        <p className="wrap text-ember-ink flex items-center gap-4 py-6 font-bold sm:text-xl">
          <Icon name="alert" size={28} className="text-ember" />
          For a medical emergency, call {clinic.emergencyNumber} or go to the nearest hospital.
        </p>
      </div>
      <div className="bg-night text-[#c4dede]">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <address className="flex max-w-md flex-col gap-3 not-italic">
            <span className="flex items-center gap-3">
              <Image src="/emblem.webp" alt="" width={44} height={44} />
              <span className="text-xl font-black text-white">{clinic.name}</span>
            </span>
            <span>{address}</span>
            <span>Phone: {clinic.phone}</span>
          </address>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col items-start">
              <p className="text-mint mb-1 text-[15px] font-bold tracking-[0.1em] uppercase">{column.title}</p>
              {column.items.map(([href, label]) => (
                <Link key={href} href={href} prefetch={false} className="flex min-h-11 items-center text-white no-underline hover:underline">
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
