import type { ReactNode } from "react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  badge?: string;
  className?: string;
}

export default function FeatureCard({
  title,
  description,
  icon,
  badge,
  className = "",
}: FeatureCardProps) {
  return (
    <div
      className={`bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-300 flex flex-col justify-between ${className}`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          {icon && (
            <div className="w-12 h-12 rounded-xl bg-mediconnect-green/10 text-mediconnect-green flex items-center justify-center font-bold">
              {icon}
            </div>
          )}
          {badge && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-mediconnect-green bg-green-50 px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
