import type { ReactNode } from "react";

interface AuthCardProps {
  children: ReactNode;
  className?: string;
}

export default function AuthCard({ children, className = "" }: AuthCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-xl p-7 sm:p-9 transition-all ${className}`}
    >
      {children}
    </div>
  );
}
