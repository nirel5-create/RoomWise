import { Check } from "lucide-react";
import type { Room } from "../../types";
import RoomCard from "../shared/RoomCard";
import { useTranslation } from "react-i18next";

type RoomListProps = {
    availableRooms: Room[];
    chosenRoom: Room | null;
    onChooseRoom: (room: Room) => void;
};

export default function RoomList({ availableRooms, chosenRoom, onChooseRoom }: RoomListProps) {
    const { t } = useTranslation();

    return (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {availableRooms.map(room => {
                const isChosen = room.roomId === chosenRoom?.roomId;

                return (
                    <button
                        key={room.roomId}
                        type="button"
                        onClick={() => onChooseRoom(room)}
                        className="text-start"
                    >
                        <RoomCard room={room} isChosen={isChosen} badge={
                            <span className={`flex items-center gap-1 text-xs font-bold ${isChosen ? "text-indigo-600" : "text-zinc-500"}`}>
                                {isChosen && <Check className="size-3.5" aria-hidden="true" />}
                                {isChosen ? t("chosen") : t("choose")}
                            </span>
                        } />
                    </button>
                );
            })}
        </div>
    );
}
