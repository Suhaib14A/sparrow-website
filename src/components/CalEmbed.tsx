"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { calBrand } from "@/config/cal";
import { CalLoading } from "./CalLoading";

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

  return (
    <div className="relative min-h-[700px]">
      {status !== "ready" && <CalLoading failed={status === "failed"} />}
      <Cal
        namespace={namespace}
        calLink={calLink}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
      />
    </div>
  );
}
