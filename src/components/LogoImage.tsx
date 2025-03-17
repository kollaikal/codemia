
import React, { useRef, useEffect } from "react";
import Logo from "./Logo";

const LogoImage = ({ size = "xl", withBackground = true, withText = false }: { 
  size?: "sm" | "md" | "lg" | "xl",
  withBackground?: boolean,
  withText?: boolean
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This component is primarily used to render the logo for exporting as an image
    // You can take a screenshot of this component or use html2canvas to save it
    console.log("Logo component ready for image capture");
  }, []);

  return (
    <div 
      ref={containerRef}
      className={`flex items-center justify-center ${withBackground ? "bg-white p-4 rounded" : ""}`}
      style={{ width: size === "xl" ? "256px" : "128px", height: size === "xl" ? "256px" : "128px" }}
    >
      <Logo size={size} withText={withText} />
    </div>
  );
};

export default LogoImage;
