
import React from "react";
import { Code } from "lucide-react"; // Using Code icon for a sleek tech look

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

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
    xl: "text-2xl"
  };

  const iconSizes = {
    sm: 12,
    md: 16,
    lg: 20,
    xl: 32
  };

  return (
    <div className="flex items-center space-x-2">
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold overflow-hidden shadow-md`}>
        <div className="absolute inset-0 bg-white opacity-10 clip-diagonal"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-grid-white/10 bg-[size:6px_6px]"></div>
        <Code size={iconSizes[size]} className="relative z-10 text-white" strokeWidth={2.5} />
      </div>
      
      {withText && (
        <span className={`font-semibold ${textSizeClasses[size]}`}>
          Codemia
        </span>
      )}
    </div>
  );
};

export default Logo;
