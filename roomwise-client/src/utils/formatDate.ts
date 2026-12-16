// Converts "2026-11-25" to "25.11.2026"
export function formatDate(isoDate: string): string {
    const [year, month, day] = isoDate.split("-");
    return `${day}.${month}.${year}`;
}
