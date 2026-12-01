/**
 * Bookings reports time zones as Windows names ("Bangladesh Standard Time") and only
 * accepts those back, while Intl needs IANA names. Covers the zones Axiler operates in;
 * unknown values fall back to UTC.
 */
const windowsToIana: Record<string, string> = {
  UTC: "UTC",
  "Coordinated Universal Time": "UTC",
  "GMT Standard Time": "Europe/London",
  "Greenwich Standard Time": "Atlantic/Reykjavik",
  "W. Europe Standard Time": "Europe/Berlin",
  "Romance Standard Time": "Europe/Paris",
  "Central Europe Standard Time": "Europe/Budapest",
  "Arabian Standard Time": "Asia/Dubai",
  "India Standard Time": "Asia/Kolkata",
  "Bangladesh Standard Time": "Asia/Dhaka",
  "SE Asia Standard Time": "Asia/Bangkok",
  "Singapore Standard Time": "Asia/Singapore",
  "Malay Peninsula Standard Time": "Asia/Kuala_Lumpur",
  "China Standard Time": "Asia/Shanghai",
  "Taipei Standard Time": "Asia/Taipei",
  "Tokyo Standard Time": "Asia/Tokyo",
  "AUS Eastern Standard Time": "Australia/Sydney",
  "Eastern Standard Time": "America/New_York",
  "Central Standard Time": "America/Chicago",
  "Pacific Standard Time": "America/Los_Angeles",
};

const ianaToWindows: Record<string, string> = {
  ...Object.fromEntries(Object.entries(windowsToIana).map(([windows, iana]) => [iana, windows])),
  UTC: "UTC",
  "Asia/Jakarta": "SE Asia Standard Time",
  "Asia/Ho_Chi_Minh": "SE Asia Standard Time",
  "Asia/Manila": "Singapore Standard Time",
  "Asia/Hong_Kong": "China Standard Time",
};

export function toIanaTimeZone(windowsName: string | undefined): string {
  if (!windowsName) return "UTC";
  if (windowsToIana[windowsName]) return windowsToIana[windowsName];
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: windowsName });
    return windowsName;
  } catch {
    return "UTC";
  }
}

export function toWindowsTimeZone(ianaName: string | undefined): string | undefined {
  return ianaName ? ianaToWindows[ianaName] : undefined;
}

/** Minutes in an ISO-8601 duration such as `PT30M`, `P1D` or `P365D`. */
export function durationToMinutes(duration: string | undefined): number {
  const match = duration?.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?)?$/);
  if (!match) return 0;
  const [, days = "0", hours = "0", minutes = "0", seconds = "0"] = match;
  return Number(days) * 1440 + Number(hours) * 60 + Number(minutes) + Math.round(Number(seconds) / 60);
}

/** `09:00:00.0000000` → 540. `00:00` as an end time means midnight, so callers pass `isEnd`. */
export function timeOfDayToMinutes(value: string, isEnd = false): number {
  const [hours = "0", minutes = "0"] = value.split(":");
  const total = Number(hours) * 60 + Number(minutes);
  return isEnd && total === 0 ? 1440 : total;
}

const partsFormatters = new Map<string, Intl.DateTimeFormat>();

function zonedParts(instant: number, timeZone: string) {
  let formatter = partsFormatters.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    partsFormatters.set(timeZone, formatter);
  }
  const parts = Object.fromEntries(
    formatter.formatToParts(new Date(instant)).map((part) => [part.type, part.value]),
  );
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
    second: Number(parts.second),
  };
}

function offsetMs(instant: number, timeZone: string) {
  const p = zonedParts(instant, timeZone);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(instant / 1000) * 1000;
}

/** Wall-clock time in `timeZone` → epoch ms. Minutes may exceed a day (e.g. 1440 = next midnight). */
export function zonedTimeToEpoch(
  date: { year: number; month: number; day: number },
  minutes: number,
  timeZone: string,
): number {
  const wallClock = Date.UTC(date.year, date.month - 1, date.day, 0, minutes);
  const firstGuess = wallClock - offsetMs(wallClock, timeZone);
  const corrected = wallClock - offsetMs(firstGuess, timeZone);
  return corrected;
}

/** Calendar date in `timeZone` for an instant. */
export function zonedDate(instant: number, timeZone: string) {
  const { year, month, day } = zonedParts(instant, timeZone);
  return { year, month, day };
}

/** Graph `dateTimeTimeZone` (UTC) → epoch ms. */
export function graphUtcToEpoch(value: { dateTime: string }): number {
  return Date.parse(value.dateTime.endsWith("Z") ? value.dateTime : `${value.dateTime}Z`);
}

/** Epoch ms → Graph `dateTimeTimeZone` in UTC. */
export function epochToGraphUtc(epoch: number) {
  return { dateTime: new Date(epoch).toISOString().replace(/\.\d{3}Z$/, ""), timeZone: "UTC" };
}
