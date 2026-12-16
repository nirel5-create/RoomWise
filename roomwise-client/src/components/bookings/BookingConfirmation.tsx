import { useTranslation } from "react-i18next";
import type { Room, SearchCriteria } from "../../types";
import { formatDate } from "../../utils/formatDate";

type BookingConfirmationProps = {
    chosenRoom: Room;
    criteria: SearchCriteria;
    onConfirmation: () => void;
};

export default function BookingConfirmation({ chosenRoom, criteria, onConfirmation }: BookingConfirmationProps) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col gap-3 rounded-2xl bg-zinc-900 p-4 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-x-6 gap-y-1">
                <span>{t("room")} <b className="text-white">{chosenRoom.roomName}</b></span>
                <span>{t("date")} <b className="text-white">{formatDate(criteria.date)}</b></span>
                <span>{t("hours")} <b className="text-white" dir="ltr">{criteria.startTime}–{criteria.endTime}</b></span>
            </div>
            <button
                onClick={onConfirmation}
                className="rounded-xl bg-indigo-600 px-6 py-2.5 font-bold text-white transition hover:bg-indigo-500"
            >
                {t("confirmBooking")}
            </button>
        </div>
    );
}
