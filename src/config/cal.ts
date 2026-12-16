/** The only place for Cal.com links. */
export const cal = {
  clinic: {
    namespace: "clinic",
    calLink: "sparrow-clinic/[CLINIC VISIT EVENT SLUG]",
  },
  online: {
    namespace: "online",
    calLink: "sparrow-clinic/online",
  },
} as const;

export type VisitType = keyof typeof cal;

/** Cal.com brand colour, matched to the site's teal. */
export const calBrand = { light: "#1B696D", dark: "#7FD0CF" };

export const calPageUrl = (calLink: string) => `https://cal.com/${encodeURI(calLink)}`;
