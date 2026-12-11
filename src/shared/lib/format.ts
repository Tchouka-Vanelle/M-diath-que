// Formate les dates de prêt en français ; les dates ISO sont interprétées en UTC pour éviter les décalages.
const dateFormatter = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const relativeFormatter = new Intl.RelativeTimeFormat("fr-FR", { numeric: "auto" });
export function formatDate(value: string): string { return dateFormatter.format(new Date(`${value}T00:00:00Z`)); }
export function daysUntil(value: string, today = new Date()): number {
  const due = Date.parse(`${value}T00:00:00Z`);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((due - now) / 86_400_000);
}
export function formatDueIn(value: string, today = new Date()): string {
  const days = daysUntil(value, today);
  return days === 0 ? "aujourd’hui" : relativeFormatter.format(days, "day");
}
export function addDays(date: Date, days: number): Date { const result = new Date(date); result.setDate(result.getDate() + days); return result; }
export function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
