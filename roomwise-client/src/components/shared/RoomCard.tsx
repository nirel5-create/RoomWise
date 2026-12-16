import type { LucideIcon } from "lucide-react";
import { DoorOpen, Dumbbell, Layers, Monitor, School, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Room } from "../../types";
import type { ReactNode } from "react";

type RoomCardProps = {
    room: Room;
    isChosen?: boolean;
    badge?: ReactNode;
};

const roomTypeIcons: Record<string, LucideIcon> = {
    Computers: Monitor,
    Gym: Dumbbell,
    Classroom: School,
};

export default function RoomCard({ room, isChosen, badge }: RoomCardProps) {
    const { t } = useTranslation();
    const RoomIcon = roomTypeIcons[room.roomType] ?? DoorOpen;

    return (<div className={`flex h-full flex-col gap-2 rounded-2xl border bg-white p-4 transition motion-safe:hover:-translate-y-0.5 ${isChosen ? "border-indigo-600 ring-1 ring-indigo-600" : "border-zinc-200 hover:border-zinc-400"
        }`}>
        <div className="flex items-center justify-between">
            <RoomIcon className={`size-6 ${isChosen ? "text-indigo-600" : "text-zinc-500"}`} aria-hidden="true" />
            {badge}
        </div>
        <span className="text-2xl font-extrabold">{room.roomName}</span>
        <span className="text-sm text-zinc-500">{t(`roomTypes.${room.roomType}`)}</span>
        <div className="flex gap-4 border-t border-zinc-100 pt-2 text-sm text-zinc-600">
            <span className="flex items-center gap-1" title={t("capacity")}>
                <Users className="size-4" aria-hidden="true" />
                {room.capacity}
            </span>
            <span className="flex items-center gap-1">
                <Layers className="size-4" aria-hidden="true" />
                {t("floor")} {room.floor}
            </span>
        </div></div>);
}
