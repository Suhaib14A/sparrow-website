import { Icon } from "./Icon";

/** Fills the 700px calendar space while Cal.com loads, so the page does not jump. */
export function CalLoading({ failed = false }: { failed?: boolean }) {
  return (
    <div role="status" className="absolute inset-0 flex min-h-[700px] flex-col items-center justify-center gap-4 p-6 text-center">
      <span className="bg-mist text-teal flex size-[72px] items-center justify-center rounded-full">
        <Icon name="calendar" size={32} />
      </span>
      <p className="text-ink text-xl font-bold">{failed ? "The calendar could not load" : "Loading the booking calendar..."}</p>
      <p className="text-muted">{failed ? "Please use the link below, WhatsApp or a phone call." : "If it does not appear, use the link below."}</p>
    </div>
  );
}
