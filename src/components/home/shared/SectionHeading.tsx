interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  align?: "center" | "left";
}

export default function SectionHeading({
  title,
  subtitle,
  badgeText,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-8 md:mb-10 ${alignClass}`}>
      {badgeText && (
        <span className="inline-block px-3 py-1 mb-2.5 text-[11px] font-bold text-mediconnect-green bg-mediconnect-green/10 rounded-full uppercase tracking-wider">
          {badgeText}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base text-gray-600 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
