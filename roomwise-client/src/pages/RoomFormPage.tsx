import { useTranslation } from "react-i18next";
import Header from "../components/shared/Header";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FormField from "../components/shared/FormField";
import { DoorOpen, Layers, Shapes, Users } from "lucide-react";
import type { Room } from "../types";
import RoomCard from "../components/shared/RoomCard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addRoom, getRoom, getRoomTypes, updateRoom } from "../api/roomsApi";

export default function RoomFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;
    const { data: existingRoom, isLoading, isError } = useQuery({
        queryKey: ["rooms", id],
        queryFn: () => getRoom(Number(id)),
        enabled: isEdit,
    });
    const { data: roomTypes = [] } = useQuery({
        queryKey: ["roomTypes"],
        queryFn: getRoomTypes,
        staleTime: Infinity,
    });
    const { t } = useTranslation();
    const [roomName, setRoomName] = useState("");
    const [capacity, setCapacity] = useState(0);
    const [floor, setFloor] = useState(0);
    const [roomType, setRoomType] = useState("");

    // Fill the form once the room arrives from the server
    useEffect(() => {
        if (existingRoom) {
            setRoomName(existingRoom.roomName);
            setCapacity(existingRoom.capacity);
            setFloor(existingRoom.floor);
            setRoomType(existingRoom.roomType);
        }
    }, [existingRoom]);

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const saveMutation = useMutation({
        mutationFn: async (room: Room) => {
            if (isEdit) await updateRoom(room);
            else await addRoom(room);
        },
        onSuccess: () => {
            // The cached rooms list is now outdated
            queryClient.invalidateQueries({ queryKey: ["rooms"] });
            navigate("/rooms");
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveMutation.mutate({ roomId: Number(id ?? 0), roomName, capacity, floor, roomType });
    };

    const previewRoom: Room = { roomId: 0, roomName, capacity, floor, roomType };

    return (<div className="min-h-screen bg-zinc-50 text-zinc-900">
        <Header>
            <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">{t(isEdit ? "editRoom" : "addRoom")}</h1>
            <p className="mt-3 text-zinc-400 md:text-lg">{t("roomFormSubtitle")}</p>
        </Header>

        <main className="mx-auto -mt-12 max-w-5xl px-4 pb-10 md:px-6">
            {isLoading && <p>{t("loadingRoom")}</p>}
            {isError && <p>{t("loadRoomError")}</p>}
            {saveMutation.isError && <p className="text-red-600">{saveMutation.error.message}</p>}
            <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start">
                <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:grid-cols-2">
                    <FormField label={t("roomName")} icon={DoorOpen}>
                        <input
                            type="text"
                            required
                            value={roomName}
                            onChange={e => setRoomName(e.target.value)}
                        />
                    </FormField>

                    <FormField label={t("capacity")} icon={Users}>
                        <input
                            type="number"
                            required
                            min={1}
                            value={capacity}
                            onChange={e => setCapacity(Number(e.target.value))}
                        />
                    </FormField>

                    <FormField label={t("floor")} icon={Layers}>
                        <input
                            type="number"
                            required
                            value={floor}
                            onChange={e => setFloor(Number(e.target.value))}
                        />
                    </FormField>

                    <FormField label={t("roomType")} icon={Shapes}>
                        <select
                            required
                            value={roomType}
                            onChange={e => setRoomType(e.target.value)}
                        >
                            <option value="" disabled>{t("chooseRoomType")}</option>
                            {roomTypes.map(type => (
                                <option key={type} value={type}>{t(`roomTypes.${type}`)}</option>
                            ))}
                        </select>
                    </FormField>

                    <div className="flex gap-3 md:col-span-2">
                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                        >
                            {t("save")}
                        </button>
                        <Link
                            to="/rooms"
                            className="rounded-xl border border-zinc-300 px-6 py-3 font-bold text-zinc-700 transition hover:bg-zinc-100"
                        >
                            {t("cancel")}
                        </Link>
                    </div>
                </form>
                <aside>
                    <RoomCard room={previewRoom} badge={<span className="text-xs font-bold text-zinc-500">{t("preview")}</span>} />
                </aside>
            </div>
        </main>
    </div>);
}
