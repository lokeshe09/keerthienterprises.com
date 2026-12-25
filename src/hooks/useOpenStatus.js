import { useEffect, useState } from "react";

// Office hours: Monday–Saturday, 10:00–18:30, India Standard Time.
const OPEN = 10 * 60;
const CLOSE = 18 * 60 + 30;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function computeStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const workday = day >= 1 && day <= 6;

  if (workday && minutes >= OPEN && minutes < CLOSE) {
    return { open: true, label: "Open now, until 6:30 PM" };
  }
  if (workday && minutes < OPEN) {
    return { open: false, label: "Closed, opens today at 10:00 AM" };
  }
  // After closing, or Sunday: next opening day (Sunday → Monday, Saturday → Monday).
  const next = day === 6 || day === 0 ? 1 : day + 1;
  const when = next === day + 1 && day !== 0 ? "tomorrow" : DAYS[next];
  return { open: false, label: `Closed, opens ${when} at 10:00 AM` };
}

// Live "open / closed" status for the office, refreshed every minute.
export default function useOpenStatus() {
  const [status, setStatus] = useState(() => computeStatus());
  useEffect(() => {
    const id = setInterval(() => setStatus(computeStatus()), 60 * 1000);
    return () => clearInterval(id);
  }, []);
  return status;
}
