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
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {badgeText && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-bold text-mediconnect-green bg-mediconnect-green/10 rounded-full uppercase tracking-wider">
          {badgeText}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base md:text-lg text-gray-600 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
