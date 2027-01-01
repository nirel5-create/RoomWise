import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import type { Booking } from "../../types";
import { formatTime } from "../../utils/formatDate";

type WeekCalendarProps = {
    days: string[];
    bookings: Booking[];
};

// Hours that are always shown. Earlier or later bookings extend the range
const FIRST_HOUR = 8;
const LAST_HOUR = 16;

export default function WeekCalendar({ days, bookings }: WeekCalendarProps) {
    const { i18n } = useTranslation();

    const weekBookings = bookings.filter(b => days.includes(b.startTime.slice(0, 10)));
    const startHours = weekBookings.map(b => Number(b.startTime.slice(11, 13)));
    const firstHour = Math.min(FIRST_HOUR, ...startHours);
    const lastHour = Math.max(LAST_HOUR, ...startHours);
    const hours = Array.from({ length: lastHour - firstHour + 1 }, (_, i) => String(firstHour + i).padStart(2, "0"));

    const formatDay = (day: string) =>
        new Date(`${day}T00:00`).toLocaleDateString(i18n.language, { weekday: "short", day: "numeric", month: "numeric" });

    return (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <div className="grid min-w-3xl text-sm" style={{ gridTemplateColumns: `4rem repeat(${days.length}, minmax(0, 1fr))` }}>
                <div className="bg-zinc-100" />
                {days.map(day => (
                    <div key={day} className="border-s border-zinc-200 bg-zinc-100 p-3 font-bold text-zinc-700">{formatDay(day)}</div>
                ))}

                {hours.map(hour => (
                    <Fragment key={hour}>
                        <div className="border-t border-zinc-100 p-2 text-zinc-500">{hour}:00</div>
                        {days.map(day => (
                            <div key={day} className="min-h-16 space-y-1 border-s border-t border-zinc-100 p-1">
                                {weekBookings.filter(b => b.startTime.startsWith(`${day}T${hour}`)).map(booking => (
                                    <div key={booking.bookingId} className="rounded-lg bg-indigo-50 p-2 text-xs text-indigo-700">
                                        <p className="text-sm font-bold text-indigo-900">{booking.roomName}</p>
                                        <p><bdi>{booking.lessonName}</bdi> · <bdi>{booking.groupName}</bdi></p>
                                        <p dir="ltr" className="text-end">{formatTime(booking.startTime)}–{formatTime(booking.endTime)}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
