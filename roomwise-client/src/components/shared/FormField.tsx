import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type FormFieldProps = {
    label: string;
    icon: LucideIcon;
    children: ReactNode;
};

export default function FormField({ label, icon: Icon, children }: FormFieldProps) {
    return (<label className="form-field flex flex-col gap-1">
        <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-500">
            <Icon className="size-3.5" aria-hidden="true" />
            {label}</span>
        {children}
    </label>);
}
