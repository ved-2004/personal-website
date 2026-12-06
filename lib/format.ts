const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-11-23" -> "Nov 23, 2026", "2026-09" -> "Sep 2026". */
export function formatDate(value: string): string {
  const [y, m, d] = value.split("-");
  if (!m) return y;
  const month = MONTHS[Number(m) - 1];
  return d ? `${month} ${Number(d)}, ${y}` : `${month} ${y}`;
}

export function formatRange(start: string, end?: string): string {
  if (!end) return formatDate(start);
  return `${formatDate(start)} to ${end === "present" ? "present" : formatDate(end)}`;
}
