import { clinic, links } from "@/config/clinic";

export function MapEmbed() {
  return (
    <iframe
      src={links.mapEmbed}
      title={`Map showing ${clinic.name}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="bg-mist-deep h-[400px] w-full rounded-[28px] border-0"
    />
  );
}
