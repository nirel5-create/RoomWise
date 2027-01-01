import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import type { Booking } from "../../types";
import { formatDate, formatTime } from "../../utils/formatDate";

type BookingDetailsProps = {
    booking: Booking;
    onDelete: () => void;
    onClose: () => void;
};

export default function BookingDetails({ booking, onDelete, onClose }: BookingDetailsProps) {
    const { t } = useTranslation();

    return (
        <div className="sticky bottom-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-lg">
            <div>
                <p className="font-extrabold">
                    {t("room")} <bdi>{booking.roomName}</bdi> · <bdi>{booking.lessonName}</bdi> · {t("group")} <bdi>{booking.groupName}</bdi>
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                    {formatDate(booking.startTime.slice(0, 10))} · <span dir="ltr">{formatTime(booking.startTime)}–{formatTime(booking.endTime)}</span>
                </p>
            </div>
            <div className="flex items-center gap-2">
                <button
                    type="button"
                    onClick={onDelete}
                    className="rounded-xl bg-red-600 px-5 py-2.5 font-bold text-white transition hover:bg-red-700"
                >
                    {t("deleteBooking")}
                </button>
                <button
                    type="button"
                    aria-label={t("close")}
                    onClick={onClose}
                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                >
                    <X className="size-5" aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}
