import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

// Consistent label + input + error-message wrapper used across the application form.
export default function FormField({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-ink-light">{hint}</p>}
      {error && (
        <p className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClass =
  "w-full rounded-xl border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-light/60 transition-colors duration-150 outline-none";

export function fieldBorderClass(hasError?: string) {
  return hasError
    ? "border-red-400 focus:border-red-500"
    : "border-black/10 focus:border-primary";
}
