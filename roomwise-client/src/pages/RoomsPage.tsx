import { useTranslation } from "react-i18next";
import Header from "../components/shared/Header";
import RoomsTable from "../components/rooms/RoomsTable";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import ConfirmDialog from "../components/shared/ConfirmDialog";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteRoom, getRooms } from "../api/roomsApi";
import type { Room } from "../types";

export default function RoomsPage() {
    const { t } = useTranslation();
    const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);
    const { data, isLoading, isError } = useQuery({
        queryKey: ["rooms"],
        queryFn: getRooms,
    });

    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: deleteRoom,
        onSuccess: () => {
            // The cached rooms list is now outdated
            queryClient.invalidateQueries({ queryKey: ["rooms"] });
        },
        onSettled: () => setRoomToDelete(null),
    });

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <Header>
                <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">{t("roomsTitle")}</h1>
                <p className="mt-3 text-zinc-400 md:text-lg">{t("roomsSubtitle")}</p>

                <Link
                    to="/rooms/new"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    {t("addRoom")}
                </Link>
            </Header>


            <main className="mx-auto -mt-12 max-w-5xl px-4 pb-10 md:px-6">

                {isLoading && <p>{t("loadingRooms")}</p>}
                {isError && <p>{t("loadRoomsError")}</p>}
                {deleteMutation.isError && <p className="text-red-600">{deleteMutation.error.message}</p>}
                {data && <RoomsTable rooms={data} onDelete={setRoomToDelete} />}

            </main>

            {roomToDelete && (
                <ConfirmDialog
                    message={t("deleteRoomConfirm", { roomName: roomToDelete.roomName })}
                    onCancel={() => setRoomToDelete(null)}
                    onConfirm={() => deleteMutation.mutate(roomToDelete.id)}
                />
            )}
        </div>
    );

}
