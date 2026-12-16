import { useTranslation } from "react-i18next";

type ConfirmDialogProps = {
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
};

export default function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmDialogProps) {
    const { t } = useTranslation();

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-zinc-900/60 p-4">
            <div role="dialog" aria-modal="true" className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
                <p className="font-bold">{message}</p>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-zinc-300 px-5 py-2.5 font-bold text-zinc-700 transition hover:bg-zinc-100"
                    >
                        {t("cancel")}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-xl bg-red-600 px-5 py-2.5 font-bold text-white transition hover:bg-red-700"
                    >
                        {t("delete")}
                    </button>
                </div>
            </div>
        </div>
    );
}
