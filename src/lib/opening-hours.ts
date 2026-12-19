import { site } from "./site";

const OPEN = 16;
const CLOSE = 22;

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const HOURS_LABEL = "4pm – 10pm";

export type OpeningStatus = { label: string; open: boolean; today: string };

/** Opening status in the restaurant's own time zone. Every day keeps the same hours. */
export function getOpeningStatus(now = new Date()): OpeningStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    weekday: "long",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(part("hour"));
  const today = part("weekday");

  if (hour < OPEN) return { label: "Opens today at 4pm", open: false, today };
  if (hour < CLOSE) return { label: "Open now until 10pm", open: true, today };
  return { label: "Opens tomorrow at 4pm", open: false, today };
}

export const openingHours = DAYS.map((day) => ({ day, hours: HOURS_LABEL }));
