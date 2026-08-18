import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = ({ className = "", children, ...props }) => {
  return (
    <div className={`max-w-7xl mx-auto px-6 ${className}`} {...props}>
      {children}
    </div>
  );
};

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "cream" | "dark" | "sand" | "white";
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  variant = "cream",
  className = "",
  children,
  ...props
}) => {
  const variants = {
    cream: "bg-[#FAF8F3] text-[#0A241C]",
    dark: "bg-[#06352A] text-[#FAF8F3]",
    sand: "bg-[#F7F5F1] text-[#0A241C]",
    white: "bg-white text-[#0A241C]",
  };

  return (
    <section className={`py-20 lg:py-28 relative overflow-hidden ${variants[variant]} ${className}`} {...props}>
      {children}
    </section>
  );
};
