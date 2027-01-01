// Converts "2026-11-25" to "25.11.2026"
export function formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}`;
}
// Converts "2027-01-04T08:51:00" to "08:51"
export function formatTime(isoDateTime: string): string {
    return isoDateTime.slice(11, 16);
}
// Converts a Date to "2027-01-04", in local time
export function toIsoDate(date: Date): string {
    return date.toLocaleDateString("en-CA");
}
