import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark" | "glassDark" | "glassLight";
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = "light",
  className = "",
  children,
  ...props
}) => {
  const baseStyles =
    "rounded-[20px] overflow-hidden transition-all duration-300 border border-[#C89B3C]/20 shadow-xl";

  const variants = {
    light: "bg-[#FAF8F3] text-[#0A241C]",
    dark: "bg-[#06352A] text-[#FAF8F3]",
    glassDark: "glass-card-dark text-[#FAF8F3]",
    glassLight: "glass-card-light text-[#0A241C]",
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
