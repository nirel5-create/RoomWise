import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import type { Lesson, Group, SearchCriteria } from "../../types";

type SearchFormProps = {
    lessons: Lesson[];
    groups: Group[];
    onSearch: (criteria: SearchCriteria) => void;
};

export default function SearchForm({ lessons, groups, onSearch }: SearchFormProps) {
    const { t } = useTranslation();
    const [lessonId, setLessonId] = useState<number | null>(null);
    const [date, setDate] = useState<string>("");
    const [startTime, setStartTime] = useState<string>("");
    const [endTime, setEndTime] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState("");

    const selectedLesson = lessons.find(l => l.id === lessonId);
    const selectedGroup = groups.find(g => g.groupId === selectedLesson?.groupId);

    const today = new Date().toLocaleDateString("en-CA");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const now = new Date().toTimeString().slice(0, 5);
        if (lessonId === null) return;
        if (endTime <= startTime) {
            setErrorMessage("errorEndBeforeStart");
            return;
        }
        if (date === today && startTime < now) {
            setErrorMessage("errorStartInPast");
            return;
        }

        const criteria: SearchCriteria = {
            lessonId: lessonId,
            date: date,
            startTime: startTime,
            endTime: endTime,
        };

        setErrorMessage("");
        onSearch(criteria);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm motion-safe:animate-fade-in-up"
        >
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-[1.3fr_1fr_0.8fr_0.8fr_auto] lg:items-center lg:gap-0">
                <label className="flex flex-col gap-1 px-3 py-1">
                    <span className="text-xs font-bold text-zinc-500">{t("lesson")}</span>
                    <select
                        defaultValue=""
                        required
                        onChange={e => setLessonId(Number(e.target.value))}
                        className="bg-transparent font-medium outline-none"
                    >
                        <option value="" disabled>{t("chooseLesson")}</option>
                        {lessons.map(lesson => (
                            <option key={lesson.id} value={lesson.id}>{`\u2068${lesson.lessonName}\u2069`}</option>
                        ))}
                    </select>
                </label>

                <label className="flex flex-col gap-1 px-3 py-1 lg:border-s lg:border-zinc-200">
                    <span className="text-xs font-bold text-zinc-500">{t("date")}</span>
                    <input
                        type="date"
                        required
                        min={today}
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        className="bg-transparent font-medium outline-none"
                    />
                </label>

                <label className="flex flex-col gap-1 px-3 py-1 lg:border-s lg:border-zinc-200">
                    <span className="text-xs font-bold text-zinc-500">{t("startTime")}</span>
                    <input
                        type="time"
                        required
                        value={startTime}
                        onChange={e => setStartTime(e.target.value)}
                        className="bg-transparent font-medium outline-none"
                    />
                </label>

                <label className="flex flex-col gap-1 px-3 py-1 lg:border-s lg:border-zinc-200">
                    <span className="text-xs font-bold text-zinc-500">{t("endTime")}</span>
                    <input
                        type="time"
                        required
                        value={endTime}
                        onChange={e => setEndTime(e.target.value)}
                        className="bg-transparent font-medium outline-none"
                    />
                </label>

                <button
                    type="submit"
                    className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700 lg:col-span-1 lg:ms-2"
                >
                    <Search className="size-4" aria-hidden="true" />
                    {t("search")}
                </button>
            </div>

            {selectedLesson && selectedGroup && (
                <p className="mt-2 border-t border-zinc-100 px-3 pt-2 text-sm text-zinc-500">
                    {t("group")}: {selectedGroup.groupName} · {t("groupSize")}: {selectedGroup.studentCount} · {t("roomType")}: {t(`roomTypes.${selectedLesson.requiredRoomType}`)}
                </p>
            )}

            {errorMessage && (
                <p className="mt-2 px-3 text-sm font-medium text-red-600">{t(errorMessage)}</p>
            )}
        </form>
    );
}
