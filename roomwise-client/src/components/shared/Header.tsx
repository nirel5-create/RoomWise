import { DoorOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import type { ReactNode } from "react";

type HeaderProps = {
    children: ReactNode;
};

const navItems = [
    { to: "/", labelKey: "navBook" },
    { to: "/bookings", labelKey: "navBookings" },
    { to: "/rooms", labelKey: "navRooms" },
    { to: "/groups", labelKey: "navGroups" },
];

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
                <div className="flex flex-wrap items-center justify-between gap-y-4">
                    <div className="flex items-center gap-2.5">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-600">
                            <DoorOpen className="size-5 text-white" aria-hidden="true" />
                        </span>
                        <span className="text-lg font-extrabold text-white">RoomWise</span>
                    </div>
                    <nav className="order-last flex w-full flex-wrap gap-1 md:order-none md:w-auto">
                        {navItems.map(item => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === "/"}
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${isActive ? "bg-indigo-600 text-white" : "text-zinc-300 hover:bg-zinc-800"}`}
                            >
                                {t(item.labelKey)}
                            </NavLink>
                        ))}
                    </nav>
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
