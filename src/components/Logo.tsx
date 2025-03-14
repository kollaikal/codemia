
import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
}

const Logo = ({ size = "md", withText = true }: LogoProps) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
    xl: "w-16 h-16"
  };

  return (
    <div className="flex items-center space-x-2">
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold overflow-hidden`}>
        <div className="absolute inset-0 bg-white opacity-20 clip-diagonal"></div>
        <div className="relative z-10 tracking-tight">CM</div>
      </div>
      
      {withText && (
        <span className={`font-semibold ${size === "xl" ? "text-2xl" : size === "lg" ? "text-xl" : "text-lg"}`}>
          Codemia
        </span>
      )}
    </div>
  );
};

export default Logo;
