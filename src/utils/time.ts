/**
 * Timestamp helpers.
 *
 * MongoDB and the API store/report UTC, but the owner's clock is UTC+6
 * (Asia/Dhaka). The offset is configurable so another deployment can change it
 * without touching code.
 */

import { env } from "../config/env";

const DEFAULT_OFFSET_HOURS = env.TIMEZONE_OFFSET_HOURS;

function splitOffset(offsetHours: number): { sign: string; hours: string; minutes: string } {
  const sign = offsetHours >= 0 ? "+" : "-";
  const absolute = Math.abs(offsetHours);
  return {
    sign,
    hours: String(Math.floor(absolute)).padStart(2, "0"),
    minutes: String(Math.round((absolute % 1) * 60)).padStart(2, "0"),
  };
}

/** `2026-11-29T10:58:27.123+06:00` — an ISO timestamp in the configured offset. */
export function isoInOffset(
  date: Date = new Date(),
  offsetHours: number = DEFAULT_OFFSET_HOURS,
): string {
  const { sign, hours, minutes } = splitOffset(offsetHours);
  const shifted = new Date(date.getTime() + offsetHours * 60 * 60 * 1000);
  return shifted.toISOString().replace("Z", `${sign}${hours}:${minutes}`);
}

/** Human label for the configured offset, e.g. `UTC+06:00`. */
export function offsetLabel(offsetHours: number = DEFAULT_OFFSET_HOURS): string {
  const { sign, hours, minutes } = splitOffset(offsetHours);
  return `UTC${sign}${hours}:${minutes}`;
}
