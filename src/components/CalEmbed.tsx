"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { calBrand } from "@/config/cal";
import { CalLoading, calSpace } from "./CalLoading";

/** One Cal.com inline calendar. Each one on a page needs its own namespace. */
export default function CalEmbed({ namespace, calLink }: { namespace: string; calLink: string }) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let active = true;
    (async function () {
      const cal = await getCalApi({ namespace });
      if (!active) return;
      cal("on", { action: "linkReady", callback: () => setStatus("ready") });
      cal("on", { action: "linkFailed", callback: () => setStatus("failed") });
      cal("ui", {
        // The site is light only, so the calendar must not follow the visitor's dark mode.
        theme: "light",
        hideEventTypeDetails: false,
        layout: "month_view",
        cssVarsPerTheme: {
          light: { "cal-brand": calBrand.light },
          dark: { "cal-brand": calBrand.dark },
        },
      });
    })();
    return () => {
      active = false;
    };
  }, [namespace]);

  // Cal.com sets the height itself once the calendar is ready.
  return (
    <div className={`relative ${status === "ready" ? "" : calSpace}`}>
      {status !== "ready" && <CalLoading failed={status === "failed"} />}
      <Cal
        namespace={namespace}
        calLink={calLink}
        style={{ width: "100%", height: "100%", overflow: "hidden" }}
        config={{ theme: "light", layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
      />
    </div>
  );
}
