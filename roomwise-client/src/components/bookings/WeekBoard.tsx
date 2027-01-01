import { Fragment, useState } from "react";
import { useTranslation } from "react-i18next";
import type { Booking, Room } from "../../types";
import { formatTime, toIsoDate } from "../../utils/formatDate";

type WeekBoardProps = {
    days: string[];
    rooms: Room[];
    bookings: Booking[];
    onSelect: (booking: Booking) => void;
};

export default function WeekBoard({ days, rooms, bookings, onSelect }: WeekBoardProps) {
    const { t, i18n } = useTranslation();
    const [chosenDay, setChosenDay] = useState(toIsoDate(new Date()));

    // Small screens show one day at a time
    const activeDay = days.includes(chosenDay) ? chosenDay : days[0];
    const showOnSmallScreen = (day: string) => (day === activeDay ? "" : "max-lg:hidden");

    const formatDay = (day: string, options: Intl.DateTimeFormatOptions) =>
        new Date(`${day}T00:00`).toLocaleDateString(i18n.language, options);

    return (
        <div>
            <div className="mb-3 grid grid-cols-7 gap-1 lg:hidden">
                {days.map(day => (
                    <button
                        key={day}
                        type="button"
                        aria-pressed={day === activeDay}
                        onClick={() => setChosenDay(day)}
                        className={`rounded-xl border py-2 text-xs transition ${day === activeDay ? "border-indigo-600 bg-indigo-600 text-white" : "border-zinc-200 bg-white text-zinc-600"}`}
                    >
                        <span className="block">{formatDay(day, { weekday: "narrow" })}</span>
                        <span className="block text-sm font-bold">{formatDay(day, { day: "numeric" })}</span>
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-[7rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-zinc-200 bg-white text-sm lg:grid-cols-[7.5rem_repeat(7,minmax(0,1fr))]">
                <div className="bg-zinc-100 p-3 font-bold text-zinc-700">{t("room")}</div>
                {days.map(day => (
                    <div key={day} className={`border-s border-zinc-200 bg-zinc-100 p-3 font-bold text-zinc-700 ${showOnSmallScreen(day)}`}>
                        {formatDay(day, { weekday: "short", day: "numeric", month: "numeric" })}
                    </div>
                ))}

                {rooms.map(room => (
                    <Fragment key={room.roomId}>
                        <div className="border-t border-zinc-100 p-3">
                            <p className="font-bold">{room.roomName}</p>
                            <p className="text-xs text-zinc-500">{t(`roomTypes.${room.roomType}`)} · {room.capacity}</p>
                        </div>
                        {days.map(day => (
                            <div key={day} className={`min-h-16 space-y-1 border-s border-t border-zinc-100 p-1.5 ${showOnSmallScreen(day)}`}>
                                {bookings.filter(b => b.roomId === room.roomId && b.startTime.startsWith(day)).map(booking => (
                                    <button
                                        key={booking.bookingId}
                                        type="button"
                                        onClick={() => onSelect(booking)}
                                        className="block w-full rounded-lg bg-indigo-50 px-2 py-1.5 text-xs text-indigo-700 transition hover:bg-indigo-100"
                                    >
                                        <span dir="ltr" className="block text-end font-bold text-indigo-900">{formatTime(booking.startTime)}–{formatTime(booking.endTime)}</span>
                                        <span dir="ltr" className="block truncate text-end">{booking.lessonName}</span>
                                        <span dir="ltr" className="block truncate text-end">{booking.groupName}</span>
                                    </button>
                                ))}
                            </div>
                        ))}
                    </Fragment>
                ))}
            </div>
        </div>
    );
}
