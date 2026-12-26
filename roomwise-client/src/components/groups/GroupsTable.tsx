import { useTranslation } from "react-i18next";
import { Pencil, Trash2 } from "lucide-react";
import type { Group } from "../../types";
import { Link } from "react-router";

type GroupsTableProps = {
    groups: Group[];
    onDelete: (group: Group) => void;
};

export default function GroupsTable({ groups, onDelete }: GroupsTableProps) {
    const { t } = useTranslation();

    return (<div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
        <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-xs font-bold text-zinc-500">
                <tr>
                    <th className="px-4 py-3 text-start">{t("group")}</th>
                    <th className="px-4 py-3 text-start">{t("studentCount")}</th>
                    <th className="px-4 py-3 text-start">{t("lessonsCount")}</th>
                    <th className="px-4 py-3 text-end">{t("actions")}</th>
                </tr>
            </thead>
            <tbody>
                {groups.map(group => (
                    <tr key={group.groupId} className="border-t border-zinc-100">
                        <td className="px-4 py-3 font-bold">{group.groupName}</td>
                        <td className="px-4 py-3">{group.studentCount}</td>
                        <td className="px-4 py-3">{group.lessonsCount}</td>
                        <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                                <Link
                                    to={`/groups/${group.groupId}/edit`}
                                    aria-label={t("edit")}
                                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
                                >
                                    <Pencil className="size-4" aria-hidden="true" />
                                </Link>
                                <button
                                    type="button"
                                    aria-label={t("delete")}
                                    className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-50 hover:text-red-600"
                                    onClick={() => onDelete(group)}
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
