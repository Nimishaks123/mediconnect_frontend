import type { ButtonHTMLAttributes, ReactNode } from "react";

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
}

export default function AuthButton({
  children,
  isLoading = false,
  disabled,
  className = "",
  ...props
}: AuthButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={`w-full bg-mediconnect-green hover:opacity-95 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-mediconnect-green/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          <span>Signing In...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
