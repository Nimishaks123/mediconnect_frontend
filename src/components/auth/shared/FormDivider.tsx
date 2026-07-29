interface FormDividerProps {
  label?: string;
}

export default function FormDivider({ label = "or" }: FormDividerProps) {
  return (
    <div className="relative flex items-center justify-center my-5">
      <div className="border-t border-gray-200 w-full"></div>
      <span className="bg-white px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 absolute">
        {label}
      </span>
    </div>
  );
}
