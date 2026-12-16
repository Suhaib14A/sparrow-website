"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cal, calPageUrl, type VisitType } from "@/config/cal";
import { CalLoading } from "./CalLoading";
import { Icon } from "./Icon";

// Nothing from Cal.com is downloaded until a card is chosen.
const CalEmbed = dynamic(() => import("./CalEmbed"), {
  ssr: false,
  loading: () => <div className="relative min-h-[700px]"><CalLoading /></div>,
});

const cards = [
  { type: "clinic", icon: "clinic", name: "Clinic visit", line: "Visit the clinic at Lakdikapul", heading: "Book a clinic visit" },
  { type: "online", icon: "video", name: "Online consultation", line: "Video consultation from home", heading: "Book an online consultation" },
] as const;

export function BookingChooser({ onlineNote }: { onlineNote: string }) {
  const [choice, setChoice] = useState<VisitType | null>(null);
  const panel = useRef<HTMLElement>(null);
  const chosen = cards.find((card) => card.type === choice);

  useEffect(() => {
    if (choice) panel.current?.scrollIntoView({ block: "start" });
  }, [choice]);

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {cards.map((card) => {
          const on = card.type === choice;
          return (
            <div key={card.type} className="flex flex-col gap-3">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setChoice(card.type)}
                className={`shadow-card lift relative flex min-h-56 w-full cursor-pointer flex-col items-start gap-2 rounded-[26px] border-3 bg-white p-8 text-left ${on ? "border-teal" : "border-white"}`}
              >
                <span className={`mb-2 flex size-16 items-center justify-center rounded-full ${on ? "bg-teal text-white" : "bg-mist text-teal"}`}>
                  <Icon name={card.icon} size={30} />
                </span>
                <span className="text-ink text-[28px] leading-tight font-black">{card.name}</span>
                <span>{card.line}</span>
                {on && <span className="bg-teal absolute top-6 right-6 rounded-full px-3.5 py-1 text-[15px] font-bold text-white">Selected</span>}
              </button>
              {card.type === "online" && <p className="text-muted px-2">{onlineNote}</p>}
            </div>
          );
        })}
      </div>

      {chosen ? (
        <section ref={panel} aria-labelledby="calendar-heading" className="flex scroll-mt-6 flex-col gap-4">
          <h2 id="calendar-heading" className="text-[32px] leading-tight">{chosen.heading}</h2>
          <div className="card shadow-card overflow-hidden">
            <CalEmbed key={chosen.type} {...cal[chosen.type]} />
          </div>
          <a
            href={calPageUrl(cal[chosen.type].calLink)}
            target="_blank"
            rel="noopener noreferrer"
            className="link flex min-h-11 items-center gap-2 self-start"
          >
            Open the booking page in a new tab
            <Icon name="external" size={18} />
          </a>
        </section>
      ) : (
        <div className="border-line-deep flex flex-col items-center gap-2 rounded-[26px] border-2 border-dashed bg-[#f1f8f8] px-8 py-12 text-center">
          <Icon name="up" size={36} className="text-teal" />
          <p className="text-ink text-xl font-bold">Choose a card above to see open times</p>
        </div>
      )}
    </>
  );
}
