import { useTranslation } from "react-i18next";
import Header from "../components/shared/Header";
import GroupsTable from "../components/groups/GroupsTable";
import { Link } from "react-router";
import { Plus } from "lucide-react";
import { useState } from "react";
import ConfirmDialog from "../components/shared/ConfirmDialog";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "../api/http";
import { deleteGroup, getGroups } from "../api/groupsApi";
import type { Group } from "../types";

export default function GroupsPage() {
    const { t } = useTranslation();
    const [groupToDelete, setGroupToDelete] = useState<Group | null>(null);
    const { data, isLoading, isError } = useQuery({
        queryKey: ["groups"],
        queryFn: getGroups,
    });

    const queryClient = useQueryClient();

    const deleteMutation = useMutation({
        mutationFn: deleteGroup,
        onSuccess: () => {
            // The cached groups list is now outdated
            queryClient.invalidateQueries({ queryKey: ["groups"] });
        },
        onSettled: () => setGroupToDelete(null),
    });

    // Pick a translated message by HTTP status, not by the server's English text
    const getDeleteErrorKey = (error: Error) => {
        if (error instanceof ApiError && error.status === 409) return "groupHasLessons";
        if (error instanceof ApiError && error.status === 404) return "groupNotFound";
        return "deleteGroupError";
    };

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <Header>
                <h1 className="mt-10 text-3xl leading-tight font-extrabold text-white motion-safe:animate-fade-in-up md:text-5xl">{t("groupsTitle")}</h1>
                <p className="mt-3 text-zinc-400 md:text-lg">{t("groupsSubtitle")}</p>

                <Link
                    to="/groups/new"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white transition hover:bg-indigo-700"
                >
                    <Plus className="size-4" aria-hidden="true" />
                    {t("addGroup")}
                </Link>
            </Header>


            <main className="mx-auto -mt-12 max-w-5xl px-4 pb-10 md:px-6">

                {isLoading && <p>{t("loadingGroups")}</p>}
                {isError && <p>{t("loadGroupsError")}</p>}
                {data && <GroupsTable groups={data} onDelete={setGroupToDelete} />}

                {deleteMutation.isError && (
                    <p className="mt-4 text-red-600">{t(getDeleteErrorKey(deleteMutation.error))}</p>
                )}
            </main>

            {groupToDelete && (
                <ConfirmDialog
                    message={t("deleteGroupConfirm", { groupName: groupToDelete.groupName })}
                    onCancel={() => setGroupToDelete(null)}
                    onConfirm={() => deleteMutation.mutate(groupToDelete.groupId)}
                />
            )}
        </div>
    );

}
