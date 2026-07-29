interface AuthHeaderProps {
  title: string;
  subtitle?: string;
}

export default function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <div className="mb-6 space-y-1 text-left">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs sm:text-sm text-gray-600 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
