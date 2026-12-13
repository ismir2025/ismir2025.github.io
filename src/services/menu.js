// Derive the top-level menu for a given day from src/data/menu.js.
import { MENU, MILESTONES, ABOUT } from "@/data/menu";

const TIME_ZONE = "Asia/Seoul";

// The day the menu is built for, as YYYY-MM-DD in Korea Standard Time.
// A "menuDate" query parameter (for example ?menuDate=2025-06-20) overrides it,
// so any phase can be previewed and checked.
export function menuDay(now = new Date()) {
  if (typeof window !== "undefined") {
    const override = new URLSearchParams(window.location.search).get("menuDate");
    if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
  }
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);
}

function resolve(value) {
  if (!value) return null;
  if (MILESTONES[value]) return MILESTONES[value];
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  throw new Error(`Unknown milestone in menu window: ${value}`);
}

// The window of a group that covers the day, or null.
function activeWindow(group, day) {
  for (const w of group.windows || []) {
    const start = resolve(w.start);
    const end = resolve(w.end);
    if ((!start || start <= day) && (!end || day <= end)) return w;
  }
  return null;
}

// Returns { top, archived }: the groups in the top-level menu, sorted by rank
// with ties kept in list order, and the groups that are listed under About.
export function menuFor(day = menuDay()) {
  const top = [];
  const archived = [];
  MENU.forEach((group, index) => {
    const w = activeWindow(group, day);
    if (w) top.push({ group, rank: w.rank, index });
    else archived.push(group);
  });
  top.sort((a, b) => a.rank - b.rank || a.index - b.index);
  return { top: top.map((t) => t.group), archived, about: ABOUT };
}

// Every day on which the menu changes, for checking each phase.
export function menuChangeDays() {
  const days = new Set();
  for (const group of MENU) {
    for (const w of group.windows || []) {
      const start = resolve(w.start);
      const end = resolve(w.end);
      if (start) days.add(start);
      if (end) {
        const next = new Date(`${end}T00:00:00Z`);
        next.setUTCDate(next.getUTCDate() + 1);
        days.add(next.toISOString().slice(0, 10));
      }
    }
  }
  return [...days].sort();
}
