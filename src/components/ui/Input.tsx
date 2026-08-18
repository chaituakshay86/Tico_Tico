import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = "",
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-[#06352A]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-4 py-3 bg-[#FAF8F3] border border-[#C89B3C]/30 rounded-xl text-sm text-[#1E1E1E] focus-ring placeholder:text-[#5F6368] transition-colors ${
          error ? "border-red-500" : "focus:border-[#C89B3C]"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-600 mt-0.5 font-medium">{error}</span>}
    </div>
  );
};
