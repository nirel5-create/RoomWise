import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Room, SearchCriteria } from "../types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addBooking } from "../api/bookingsApi";
import { ApiError } from "../api/http";
import { getLessons } from "../api/lessonsApi";
import { getRoomsByMinCapacity } from "../api/roomsApi";
import SearchForm from "../components/bookings/SearchForm";
import RoomList from "../components/bookings/RoomList";
import BookingConfirmation from "../components/bookings/BookingConfirmation";
import HowItWorks from "../components/bookings/HowItWorks";
import Header from "../components/shared/Header";

export default function BookingPage() {
    const { t } = useTranslation();
    const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
    const [chosenRoom, setChosenRoom] = useState<Room | null>(null);
    const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);
    const { data: lessons = [], isError } = useQuery({
        queryKey: ["lessons"],
        queryFn: getLessons,
        staleTime: 5 * 60 * 1000,
    });
    const queryClient = useQueryClient();

    const bookingMutation = useMutation({
        mutationFn: addBooking,
        onSuccess: () => {
            // Both lists are now outdated: the bookings, and the bookings count of each room
            queryClient.invalidateQueries({ queryKey: ["bookings"] });
            queryClient.invalidateQueries({ queryKey: ["rooms"] });
            setChosenRoom(null);
        },
    });

    const handleSearch = async (criteria: SearchCriteria) => {
        bookingMutation.reset();
        const lesson = lessons.find(l => l.lessonId === criteria.lessonId);
        if (!lesson) return;
        const rooms = await getRoomsByMinCapacity(lesson.studentCount)

        setSearchCriteria(criteria);
        setAvailableRooms(rooms.filter(r => r.roomType === lesson.requiredRoomType));
        setChosenRoom(null);
    };

    const handleConfirmation = () => {
        if (!chosenRoom || !searchCriteria) return;
        const { lessonId, date, startTime, endTime } = searchCriteria;

        bookingMutation.mutate({
            bookingId: 0,
            roomId: chosenRoom.roomId,
            lessonId,
            startTime: `${date}T${startTime}:00`,
            endTime: `${date}T${endTime}:00`,
        });
    };

    const getBookingErrorKey = (error: Error) => {
        if (error instanceof ApiError && error.status === 409)
            return "roomTaken"
        return "bookingError";
    };

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <Header>
                <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">
                    {t("heroTitle")}
                    <br />
                    <span className="text-indigo-300">{t("heroTitleHighlight")}</span>
                </h1>
                <p className="mt-3 text-zinc-400 md:text-lg">{t("heroSubtitle")}</p>
            </Header>

            <main className="mx-auto -mt-12 max-w-5xl px-4 pb-10 md:px-6">
                <SearchForm lessons={lessons} onSearch={handleSearch} />
                {isError && <p className="mt-4 text-red-600">{t("loadLessonsError")}</p>}
                {availableRooms.length === 0 && <HowItWorks />}

                {availableRooms.length > 0 && (
                    <section className="mt-8 motion-safe:animate-fade-in-up">
                        <h2 className="mb-4 text-xl font-extrabold">
                            {t("availableRoomsCount", { count: availableRooms.length })}
                        </h2>
                        <RoomList availableRooms={availableRooms} chosenRoom={chosenRoom} onChooseRoom={setChosenRoom} />
                    </section>
                )}

                {chosenRoom && searchCriteria && (
                    <div className="mt-6 motion-safe:animate-fade-in-up">
                        <BookingConfirmation chosenRoom={chosenRoom} criteria={searchCriteria} onConfirmation={handleConfirmation} />
                    </div>
                )}
                {bookingMutation.isSuccess && <p className="mt-4 font-medium text-green-700">{t("bookingSaved")}</p>}
                {bookingMutation.isError && <p className="mt-4 text-red-600">{t(getBookingErrorKey(bookingMutation.error))}</p>}
            </main>
        </div>
    );
}
