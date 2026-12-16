import { DoorOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";

type HeaderProps = {
    children: ReactNode;
};

export default function Header({ children }: HeaderProps) {
    const { t, i18n } = useTranslation();
    const handleSwitchLanguage = () => {
        const newLanguage = i18n.language === "he" ? "en" : "he";

        i18n.changeLanguage(newLanguage);
        document.documentElement.dir = newLanguage === "he" ? "rtl" : "ltr";
        document.documentElement.lang = newLanguage;
    };

    return (
        <header className="bg-zinc-900 pt-5 pb-20">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600">
                            <DoorOpen className="size-5 text-white" aria-hidden="true" />
                        </span>
                        <span className="text-lg font-extrabold text-white">RoomWise</span>
                    </div>
                    <button
                        onClick={handleSwitchLanguage}
                        className="rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-200 transition hover:bg-zinc-800"
                    >
                        {t("switchLanguage")}
                    </button>
                </div>
                {children}
            </div>
        </header>
    );
}
