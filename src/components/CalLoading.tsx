import { Icon } from "./Icon";

/** About the height of the finished calendar, so the page does not jump when it appears. */
export const calSpace = "min-h-[700px] md:min-h-[570px]";

/** Fills the calendar space while Cal.com loads. */
export function CalLoading({ failed = false }: { failed?: boolean }) {
  return (
    <div role="status" className="card shadow-card absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <span className="bg-mist text-teal flex size-[72px] items-center justify-center rounded-full">
        <Icon name="calendar" size={32} />
      </span>
      <p className="text-ink text-xl font-bold">{failed ? "The calendar could not load" : "Loading the booking calendar..."}</p>
      <p className="text-muted">{failed ? "Please use the link below, WhatsApp or a phone call." : "If it does not appear, use the link below."}</p>
    </div>
  );
}
