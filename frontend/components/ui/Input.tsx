interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label className="text-sm font-medium text-[#FAFAFA]">{label}</label>
      )}

      <input
        {...props}
        className={`rounded-lg border border-[#27272A] bg-[#18181B] px-4 py-3 text-sm text-white outline-none transition focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] placeholder:text-[#71717A] ${className}`}
      />
    </div>
  );
}
