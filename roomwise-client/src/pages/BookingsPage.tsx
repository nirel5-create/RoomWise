import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../api/bookingsApi";
import Header from "../components/shared/Header";
import PageTitle from "../components/shared/PageTitle";
import WeekCalendar from "../components/bookings/WeekCalendar";
import { formatDate } from "../utils/formatDate";
import { getWeekDays } from "../utils/week";

const weekButtonClass = "rounded-xl border border-zinc-300 px-4 py-2 text-sm font-bold text-zinc-700 transition hover:bg-zinc-100";

export default function BookingsPage() {
    const { t } = useTranslation();
    const [weekOffset, setWeekOffset] = useState(0);
    const { data: bookings = [], isLoading, isError } = useQuery({
        queryKey: ["bookings"],
        queryFn: getBookings,
    });

    const days = getWeekDays(weekOffset);

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <Header>
                <PageTitle title={t("bookingsTitle")} subtitle={t("bookingsSubtitle")} />
            </Header>

            <main className="mx-auto -mt-12 max-w-5xl space-y-5 px-4 pb-10 md:px-6">
                <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                    <button type="button" onClick={() => setWeekOffset(weekOffset - 1)} className={weekButtonClass}>{t("previousWeek")}</button>
                    <span dir="ltr" className="font-bold">{formatDate(days[0])} – {formatDate(days[days.length - 1])}</span>
                    <button type="button" onClick={() => setWeekOffset(weekOffset + 1)} className={weekButtonClass}>{t("nextWeek")}</button>
                </div>

                {isLoading && <p>{t("loadingBookings")}</p>}
                {isError && <p className="text-red-600">{t("loadBookingsError")}</p>}
                <WeekCalendar days={days} bookings={bookings} />
            </main>
        </div>
    );
}
