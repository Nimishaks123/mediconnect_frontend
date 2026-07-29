import type { ReactNode } from "react";

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
  id?: string;
  bg?: "white" | "gray";
}

export default function SectionContainer({
  children,
  className = "",
  id,
  bg = "white",
}: SectionContainerProps) {
  const bgClass = bg === "gray" ? "bg-gray-50/60 border-y border-gray-100/80" : "bg-white";
  return (
    <section id={id} className={`py-16 md:py-20 ${bgClass} ${className}`}>
      <div className="container mx-auto px-6 max-w-7xl">{children}</div>
    </section>
  );
}
