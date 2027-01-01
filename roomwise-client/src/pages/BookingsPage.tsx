import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { deleteBooking, getBookings } from "../api/bookingsApi";
import { getRooms } from "../api/roomsApi";
import Header from "../components/shared/Header";
import PageTitle from "../components/shared/PageTitle";
import ConfirmDialog from "../components/shared/ConfirmDialog";
import WeekBoard from "../components/bookings/WeekBoard";
import BookingDetails from "../components/bookings/BookingDetails";
import { useDelete } from "../hooks/useDelete";
import type { Booking } from "../types";
import { formatDate } from "../utils/formatDate";
import { getWeekDays } from "../utils/week";

const weekButtonClass = "rounded-xl border border-zinc-300 px-4 py-2 text-sm font-bold text-zinc-700 transition hover:bg-zinc-100";

export default function BookingsPage() {
    const { t } = useTranslation();
    const [weekOffset, setWeekOffset] = useState(0);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const { data: rooms = [], isError: isRoomsError } = useQuery({ queryKey: ["rooms"], queryFn: getRooms });
    const { data: bookings = [], isLoading, isError } = useQuery({ queryKey: ["bookings"], queryFn: getBookings });
    const deleteMutation = useDelete(deleteBooking, ["bookings", "rooms"]);

    const days = getWeekDays(weekOffset);

    const handleWeekChange = (step: number) => {
        setWeekOffset(weekOffset + step);
        setSelectedBooking(null);
    };

    const handleDelete = (booking: Booking) => {
        deleteMutation.mutate(booking.bookingId, {
            onSuccess: () => setSelectedBooking(null),
            onSettled: () => setIsConfirmOpen(false),
        });
    };

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <Header>
                <PageTitle title={t("bookingsTitle")} subtitle={t("bookingsSubtitle")} />
            </Header>

            <main className="mx-auto -mt-12 max-w-5xl space-y-5 px-4 pb-10 md:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:justify-start">
                    <button type="button" onClick={() => handleWeekChange(-1)} className={weekButtonClass}>{t("previousWeek")}</button>
                    <span dir="ltr" className="text-center font-bold max-sm:order-first max-sm:w-full">{formatDate(days[0])} – {formatDate(days[days.length - 1])}</span>
                    <button type="button" onClick={() => handleWeekChange(1)} className={weekButtonClass}>{t("nextWeek")}</button>
                </div>

                {isLoading && <p>{t("loadingBookings")}</p>}
                {(isError || isRoomsError) && <p className="text-red-600">{t("loadBookingsError")}</p>}
                <WeekBoard days={days} rooms={rooms} bookings={bookings} onSelect={setSelectedBooking} />
                {deleteMutation.isError && <p className="text-red-600">{t("deleteBookingError")}</p>}
                {selectedBooking && (
                    <BookingDetails
                        booking={selectedBooking}
                        onDelete={() => setIsConfirmOpen(true)}
                        onClose={() => setSelectedBooking(null)}
                    />
                )}
            </main>

            {selectedBooking && isConfirmOpen && (
                <ConfirmDialog
                    message={t("deleteBookingConfirm", { roomName: selectedBooking.roomName })}
                    onCancel={() => setIsConfirmOpen(false)}
                    onConfirm={() => handleDelete(selectedBooking)}
                />
            )}
        </div>
    );
}
