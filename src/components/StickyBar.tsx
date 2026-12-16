import { links } from "@/config/clinic";
import { Icon } from "./Icon";

const item = "flex min-h-13 items-center justify-center gap-1.5 rounded-full text-[15px] font-bold no-underline";

/** Book, WhatsApp and Call, fixed to the bottom of the screen on phones. */
export function StickyBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="bg-ink fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid grid-cols-[1.1fr_1.25fr_0.9fr] gap-1 rounded-full p-2 shadow-xl lg:hidden"
    >
      <a href="/book/" className={`${item} text-ink bg-white`}>
        <Icon name="calendar" size={18} className="text-teal" />
        Book
      </a>
      <a href={links.whatsapp} className={`${item} text-white`}>
        <Icon name="chat" size={18} className="text-mint" />
        WhatsApp
      </a>
      <a href={links.call} className={`${item} text-white`}>
        <Icon name="phone" size={18} className="text-mint" />
        Call
      </a>
    </nav>
  );
}
