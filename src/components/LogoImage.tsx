
import React, { useRef, useEffect } from "react";
import Logo from "./Logo";
import html2canvas from "html2canvas";

interface LogoImageProps {
  size?: "sm" | "md" | "lg" | "xl";
  withBackground?: boolean;
  withText?: boolean;
  downloadable?: boolean;
  id?: string;
}

const LogoImage = ({ 
  size = "xl", 
  withBackground = true, 
  withText = false,
  downloadable = false,
  id = "logo-container"
}: LogoImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const downloadImage = async () => {
    if (!containerRef.current) return;
    
    try {
      const canvas = await html2canvas(containerRef.current, {
        backgroundColor: withBackground ? "#FFFFFF" : null,
        scale: 2, // Higher quality
      });
      
      const imageUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = imageUrl;
      downloadLink.download = "codemia-logo.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    } catch (error) {
      console.error("Error generating logo image:", error);
    }
  };

  useEffect(() => {
    console.log("Logo component ready for image capture");
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      <div 
        ref={containerRef}
        id={id}
        className={`flex items-center justify-center ${withBackground ? "bg-white p-4 rounded" : ""}`}
        style={{ 
          width: size === "xl" ? "256px" : size === "lg" ? "128px" : size === "md" ? "64px" : "32px", 
          height: size === "xl" ? "256px" : size === "lg" ? "128px" : size === "md" ? "64px" : "32px" 
        }}
      >
        <Logo size={size} withText={withText} />
      </div>
      
      {downloadable && (
        <button 
          onClick={downloadImage}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
        >
          Download Logo
        </button>
      )}
    </div>
  );
};

export default LogoImage;
