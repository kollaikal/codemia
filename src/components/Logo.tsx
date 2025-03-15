
import React from "react";
import { Code, Sparkle } from "lucide-react"; // Using Code and Sparkle icons for a tech education look

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
  className?: string;
}

const Logo = ({ size = "md", withText = true, className = "" }: LogoProps) => {
  const sizeClasses = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
    xl: "w-20 h-20"
  };

  const textSizeClasses = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl"
  };

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 24,
    xl: 40
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-blue-600 to-violet-700 rounded-lg flex items-center justify-center text-white font-bold overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-indigo-400/30`}>
        <div className="absolute inset-0 bg-white opacity-10 clip-diagonal"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-grid-white/10 bg-[size:6px_6px]"></div>
        
        {/* Main code icon */}
        <Code 
          size={iconSizes[size]} 
          className="relative z-10 text-white drop-shadow-md" 
          strokeWidth={2.5} 
        />
        
        {/* Sparkle accent in the corner */}
        <Sparkle 
          size={iconSizes[size] / 2.5} 
          className="absolute top-0.5 right-0.5 text-yellow-300 animate-pulse z-20" 
          strokeWidth={2.5}
        />
      </div>
      
      {withText && (
        <div className="flex flex-col">
          <span className={`font-bold ${textSizeClasses[size]} bg-gradient-to-r from-blue-600 to-violet-700 text-transparent bg-clip-text`}>
            Codemia
          </span>
          {size === "lg" || size === "xl" ? (
            <span className="text-xs text-gray-500 dark:text-gray-400">Learn. Code. Conquer.</span>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default Logo;
