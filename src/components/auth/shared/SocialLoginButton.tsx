import type { ButtonHTMLAttributes } from "react";

interface SocialLoginButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export default function SocialLoginButton({
  label = "Continue with Google",
  className = "",
  ...props
}: SocialLoginButtonProps) {
  return (
    <button
      type="button"
      className={`w-full flex items-center justify-center gap-3 border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 font-bold text-sm py-3 px-4 rounded-xl transition-all shadow-sm ${className}`}
      {...props}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48">
        <path
          fill="#FFC107"
          d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.9 0-12.5-5.6-12.5-12.5S17.1 11 24 11c3.2 0 6.2 1.2 8.5 3.3L38 8.8C34.3 5.4 29.4 3.5 24 3.5 12.6 3.5 3.5 12.6 3.5 24S12.6 44.5 24 44.5 44.5 35.4 44.5 24c0-1.1-.1-2.3-.3-3.5z"
        />
        <path
          fill="#FF3D00"
          d="M6.3 14.7L12.7 19.4C14.2 15.4 18.2 12.4 24 12.4c3.2 0 6.2 1.2 8.5 3.3L38 8.8C34.3 5.4 29.4 3.5 24 3.5 16.1 3.5 9.2 7.9 6.3 14.7z"
        />
        <path
          fill="#4CAF50"
          d="M24 44.5c5.4 0 10.3-1.9 14.1-5.1l-5.9-4.9c-2.3 2.1-5.3 3.3-8.5 3.3-5.3 0-9.7-3.4-11.3-8l-6.4 4.7C9.2 41.1 16.1 44.5 24 44.5z"
        />
        <path
          fill="#1976D2"
          d="M43.6 20.5H42V20H24v8h11.3c-.7 2-2 3.8-3.7 5.1l5.9 4.9C41.9 34.3 44.5 29.5 44.5 24c0-1.1-.1-2.3-.3-3.5z"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}
