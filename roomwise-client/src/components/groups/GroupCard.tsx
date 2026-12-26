import { BookOpen, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import type { Group } from "../../types";

type GroupCardProps = {
    group: Group;
    badge?: ReactNode;
};

export default function GroupCard({ group, badge }: GroupCardProps) {
    const { t } = useTranslation();

    return (
        <div className="flex h-full flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-4">
            <div className="flex items-center justify-between">
                <Users className="size-6 text-zinc-500" aria-hidden="true" />
                {badge}
            </div>
            <span className="text-2xl font-extrabold">{group.groupName}</span>
            <div className="flex gap-4 border-t border-zinc-100 pt-2 text-sm text-zinc-600">
                <span className="flex items-center gap-1" title={t("studentCount")}>
                    <Users className="size-4" aria-hidden="true" />
                    {group.studentCount}
                </span>
                <span className="flex items-center gap-1">
                    <BookOpen className="size-4" aria-hidden="true" />
                    {t("lessonsCount")}: {group.lessonsCount ?? 0}
                </span>
            </div>
        </div>
    );
}
