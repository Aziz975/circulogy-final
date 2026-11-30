// Date helpers for news and events ("YYYY-MM-DD" strings from the server).

const parse = (value) => {
  const [y, m, d] = String(value || "").split("-").map(Number);
  return y ? new Date(y, m - 1, d) : null;
};

export const formatDay = (value) =>
  parse(value)?.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) || "";

// "5–6 December 2026", "30 November – 2 December 2026", or a single day.
export const formatRange = (start, end) => {
  const a = parse(start);
  const b = parse(end);
  if (!a) return "";
  if (!b || b.getTime() === a.getTime()) return formatDay(start);
  const sameYear = a.getFullYear() === b.getFullYear();
  if (sameYear && a.getMonth() === b.getMonth()) {
    return `${a.getDate()}–${formatDay(end)}`;
  }
  const first = a.toLocaleDateString("en-IN", sameYear ? { day: "numeric", month: "long" } : { day: "numeric", month: "long", year: "numeric" });
  return `${first} – ${formatDay(end)}`;
};

// Upcoming = the event (or its last day) is today or later.
export const isUpcoming = (item) => {
  const last = parse(item.end_date || item.item_date);
  if (!last) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return last >= today;
};

export const dayAndMonth = (value) => {
  const d = parse(value);
  return d ? { day: d.getDate(), month: d.toLocaleDateString("en-IN", { month: "short" }).toUpperCase(), year: d.getFullYear() } : null;
};

export const isExternal = (url) => /^https?:/i.test(url || "");
