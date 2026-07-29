import type { InputHTMLAttributes } from "react";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function AuthInput({
  label,
  error,
  id,
  className = "",
  ...props
}: AuthInputProps) {
  const inputId = id || props.name;

  return (
    <div className="space-y-1.5 text-left">
      <label
        htmlFor={inputId}
        className="block text-xs font-bold uppercase tracking-wider text-gray-700"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={`w-full px-4 py-3 rounded-xl border ${
          error
            ? "border-red-400 focus:ring-red-400 bg-red-50/30"
            : "border-gray-200 focus:border-mediconnect-green focus:ring-mediconnect-green bg-gray-50/50 focus:bg-white"
        } text-sm font-semibold text-gray-900 placeholder-gray-400 outline-none focus:ring-2 transition-all ${className}`}
        {...props}
      />
      {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
    </div>
  );
}
