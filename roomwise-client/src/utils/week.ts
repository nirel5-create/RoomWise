import { toIsoDate } from "./formatDate";

const DAYS_SHOWN = 7; // Sunday to Saturday

// weekOffset: 0 is this week, 1 is next week, -1 is last week
export function getWeekDays(weekOffset: number): string[] {
    const sunday = new Date();
    sunday.setDate(sunday.getDate() - sunday.getDay() + weekOffset * 7);

    return Array.from({ length: DAYS_SHOWN }, (_, index) => {
        const day = new Date(sunday);
        day.setDate(sunday.getDate() + index);
        return toIsoDate(day);
    });
}
