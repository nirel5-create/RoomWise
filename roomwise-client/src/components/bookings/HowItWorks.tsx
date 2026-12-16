import { useTranslation } from "react-i18next";
import { CalendarCheck, DoorOpen, Search } from "lucide-react";

const steps = [
    { icon: Search, titleKey: "howStep1Title", textKey: "howStep1Text" },
    { icon: DoorOpen, titleKey: "howStep2Title", textKey: "howStep2Text" },
    { icon: CalendarCheck, titleKey: "howStep3Title", textKey: "howStep3Text" },
];

export default function HowItWorks() {
    const { t } = useTranslation();

    return (
        <section className="mt-12 motion-safe:animate-fade-in-up">
            <h2 className="mb-6 text-xl font-extrabold">{t("howItWorksTitle")}</h2>
            <div className="grid gap-4 md:grid-cols-3">
                {steps.map((step, index) => {
                    const StepIcon = step.icon;

                    return (
                        <div key={step.titleKey} className="rounded-2xl border border-zinc-200 bg-white p-5">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="flex size-10 items-center justify-center rounded-xl bg-zinc-100">
                                    <StepIcon className="size-5 text-zinc-700" aria-hidden="true" />
                                </span>
                                <span className="text-sm font-bold text-zinc-300">0{index + 1}</span>
                            </div>
                            <h3 className="font-bold">{t(step.titleKey)}</h3>
                            <p className="mt-1 text-sm text-zinc-500">{t(step.textKey)}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
