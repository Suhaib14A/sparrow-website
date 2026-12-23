import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";

const nav = [
  { href: "/services/", label: "Services" },
  { href: "/about-dr-zaid-mazhar-syed/", label: "About the doctor" },
  { href: "/how-to-book/", label: "How to book" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  return (
    <header className="bg-mist relative z-20">
      <div className="wrap flex items-center justify-between gap-4 py-4 lg:py-5">
        <Link
          href="/"
          prefetch={false}
          className="flex items-center gap-3.5 no-underline"
        >
          <Image
            src="/emblem.webp"
            alt="Sparrow Clinic emblem: a sparrow and a stethoscope"
            width={52}
            height={52}
            priority
          />
          <span
            className="text-teal flex flex-col leading-none"
            aria-hidden="true"
          >
            <span className="text-2xl font-black tracking-[0.03em]">
              SPARROW
            </span>
            <span className="mt-0.5 self-start text-[13px] tracking-[0.42em]">
              CLINIC
            </span>
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 text-[17px] font-bold lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className="text-ink hover:text-teal px-3.5 py-2.5 no-underline"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/book/"
            prefetch={false}
            className="btn btn-dark ml-2 min-h-[50px]"
          >
            Book an appointment
          </Link>
        </nav>
        <details className="group lg:hidden">
          <summary className="border-line text-ink flex size-12 items-center justify-center rounded-full border bg-white">
            <Icon name="menu" />
            <span className="sr-only">Menu</span>
          </summary>
          <nav
            aria-label="Mobile"
            className="shadow-card border-line absolute inset-x-4 top-full flex flex-col rounded-3xl border bg-white p-3 font-bold"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-ink flex min-h-14 items-center rounded-2xl px-4 no-underline"
              >
                {item.label}
              </a>
            ))}
            <a href="/book/" className="btn btn-main mt-2">
              Book an appointment
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
