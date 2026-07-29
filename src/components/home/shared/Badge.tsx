import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "green" | "blue" | "slate";
  className?: string;
}

export default function Badge({
  children,
  variant = "green",
  className = "",
}: BadgeProps) {
  const variantClasses = {
    green: "bg-mediconnect-green/10 text-mediconnect-green border-mediconnect-green/20",
    blue: "bg-sky-50 text-sky-700 border-sky-200",
    slate: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full border ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
