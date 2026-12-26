import { useTranslation } from "react-i18next";
import { Pencil, Trash2 } from "lucide-react";
import type { Room } from "../../types";
import { Link } from "react-router";

type RoomsTableProps = {
    rooms: Room[];
    onDelete: (room: Room) => void;
};

export default function RoomsTable({ rooms, onDelete }: RoomsTableProps) {
    const { t } = useTranslation();

    return (<div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-xs font-bold text-zinc-500">
                <tr>
                    <th className="px-4 py-3 text-start">{t("room")}</th>
                    <th className="px-4 py-3 text-start">{t("roomType")}</th>
                    <th className="px-4 py-3 text-start">{t("capacity")}</th>
                    <th className="px-4 py-3 text-start">{t("floor")}</th>
                    <th className="px-4 py-3 text-start">{t("bookingsCount")}</th>
                    <th className="px-4 py-3 text-end">{t("actions")}</th>
                </tr>
            </thead>
            <tbody>
                {rooms.map(room => (
                    <tr key={room.roomId} className="border-t border-zinc-100">
                        <td className="px-4 py-3 font-bold">{room.roomName}</td>
                        <td className="px-4 py-3">{t(`roomTypes.${room.roomType}`)}</td>
                        <td className="px-4 py-3">{room.capacity}</td>
                        <td className="px-4 py-3">{room.floor}</td>
                        <td className="px-4 py-3">{room.bookingsCount}</td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <Link
                                    to={`/rooms/${room.roomId}/edit`}
                                    aria-label={t("edit")}
                                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                                >
                                    <Pencil className="size-4" aria-hidden="true" />
                                </Link>
                                <button
                                    type="button"
                                    aria-label={t("delete")}
                                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-50 hover:text-red-600"
                                    onClick={() => onDelete(room)}
                                >
                                    <Trash2 className="size-4" aria-hidden="true" />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    );
}
