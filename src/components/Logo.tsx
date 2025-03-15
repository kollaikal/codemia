
import React, { useRef } from "react";
import { Code, Sparkle, Download } from "lucide-react"; // Added Download icon
import html2canvas from "html2canvas";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  withText?: boolean;
  className?: string;
  downloadable?: boolean;
}

const Logo = ({ size = "md", withText = true, className = "", downloadable = false }: LogoProps) => {
  const logoRef = useRef<HTMLDivElement>(null);
  
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
    xl: "w-24 h-24"
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl",
    xl: "text-4xl"
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 28,
    xl: 48
  };

  const handleDownload = async () => {
    if (logoRef.current) {
      try {
        const canvas = await html2canvas(logoRef.current, {
          backgroundColor: null, // Transparent background
          scale: 3 // Higher resolution
        });

        // Convert canvas to PNG data URL
        const dataUrl = canvas.toDataURL("image/png");
        
        // Create download link
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "codemia-logo.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (error) {
        console.error("Error generating logo PNG:", error);
      }
    }
  };

  return (
    <div className={`flex items-center gap-3 ${className} ${downloadable ? "relative" : ""}`} ref={logoRef}>
      <div className={`relative ${sizeClasses[size]} bg-gradient-to-br from-indigo-600 to-purple-700 rounded-lg flex items-center justify-center text-white font-bold overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl border border-indigo-400/30`}>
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
          <span className={`font-bold ${textSizeClasses[size]} bg-gradient-to-r from-indigo-600 to-purple-700 text-transparent bg-clip-text tracking-tight`}>
            Codemia
          </span>
          {size === "lg" || size === "xl" ? (
            <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Free & Open Source Learning</span>
          ) : null}
        </div>
      )}

      {downloadable && (
        <button 
          onClick={handleDownload}
          className="ml-2 p-2 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Download as PNG"
        >
          <Download size={iconSizes[size] < 24 ? 16 : 20} />
        </button>
      )}
    </div>
  );
};

export default Logo;
