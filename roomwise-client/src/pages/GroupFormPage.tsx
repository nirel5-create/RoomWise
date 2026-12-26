import { useTranslation } from "react-i18next";
import Header from "../components/shared/Header";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FormField from "../components/shared/FormField";
import { Tag, Users } from "lucide-react";
import type { Group } from "../types";
import GroupCard from "../components/groups/GroupCard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addGroup, getGroup, updateGroup } from "../api/groupsApi";

export default function GroupFormPage() {
    const { id } = useParams();
    const isEdit = id !== undefined;
    const { data: existingGroup, isLoading, isError } = useQuery({
        queryKey: ["groups", id],
        queryFn: () => getGroup(Number(id)),
        enabled: isEdit,
    });

    const { t } = useTranslation();
    const [groupName, setGroupName] = useState("");
    const [studentCount, setStudentCount] = useState(0);

    // Fill the form once the group arrives from the server
    useEffect(() => {
        if (existingGroup) {
            setGroupName(existingGroup.groupName);
            setStudentCount(existingGroup.studentCount);
        }
    }, [existingGroup]);

    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const saveMutation = useMutation({
        mutationFn: async (group: Group) => {
            if (isEdit) await updateGroup(group);
            else await addGroup(group);
        },
        onSuccess: () => {
            // The cached groups list is now outdated
            queryClient.invalidateQueries({ queryKey: ["groups"] });
            navigate("/groups");
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        saveMutation.mutate({ groupId: Number(id ?? 0), groupName, studentCount});
    };

    const previewGroup: Group = { groupId: 0, groupName, studentCount, lessonsCount: existingGroup?.lessonsCount };

    return (<div className="min-h-screen bg-zinc-50 text-zinc-900">
        <Header>
            <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">{t(isEdit ? "editGroup" : "addGroup")}</h1>
            <p className="mt-3 text-zinc-400 md:text-lg">{t("groupFormSubtitle")}</p>
        </Header>

        <main className="mx-auto -mt-12 max-w-5xl px-4 pb-10 md:px-6">
            {isLoading && <p>{t("loadingGroup")}</p>}
            {isError && <p>{t("loadGroupError")}</p>}
            {saveMutation.isError && <p className="text-red-600">{saveMutation.error.message}</p>}
            <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-start">
                <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm md:grid-cols-2">
                    <FormField label={t("groupName")} icon={Tag}>
                        <input
                            type="text"
                            required
                            value={groupName}
                            onChange={e => setGroupName(e.target.value)}
                        />
                    </FormField>

                    <FormField label={t("studentCount")} icon={Users}>
                        <input
                            type="number"
                            required
                            min={1}
                            value={studentCount}
                            onChange={e => setStudentCount(Number(e.target.value))}
                        />
                    </FormField>

                    <div className="flex gap-3 md:col-span-2">
                        <button
                            type="submit"
                            className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                        >
                            {t("save")}
                        </button>
                        <Link
                            to="/groups"
                            className="rounded-xl border border-zinc-300 px-6 py-3 font-bold text-zinc-700 transition hover:bg-zinc-100"
                        >
                            {t("cancel")}
                        </Link>
                    </div>
                </form>
                <aside>
                    <GroupCard group={previewGroup} badge={<span className="text-xs font-bold text-zinc-500">{t("preview")}</span>} />
                </aside>
            </div>
        </main>
    </div>);
}
