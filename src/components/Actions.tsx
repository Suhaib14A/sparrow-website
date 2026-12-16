import Link from "next/link";
import { links } from "@/config/clinic";
import { Icon } from "./Icon";

export function BookButton({ className = "btn-main" }: { className?: string }) {
  return (
    <Link href="/book/" prefetch={false} className={`btn ${className}`}>
      Book an appointment
      <Icon name="arrow" size={20} />
    </Link>
  );
}

export function WhatsAppButton({ className = "btn-light" }: { className?: string }) {
  return (
    <a href={links.whatsapp} className={`btn ${className}`}>
      <Icon name="chat" className="text-teal" />
      Chat on WhatsApp
    </a>
  );
}

export function CallButton({ className = "btn-light" }: { className?: string }) {
  return (
    <a href={links.call} className={`btn ${className}`}>
      <Icon name="phone" className="text-teal" />
      Call us
    </a>
  );
}
