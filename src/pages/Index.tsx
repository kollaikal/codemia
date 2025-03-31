
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CallToActionSection from "@/components/CallToActionSection";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";
import { useTheme } from "@/contexts/ThemeContext";

const Index = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  
  useEffect(() => {
    // Simulate content loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
      <main className="flex-grow w-full">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
