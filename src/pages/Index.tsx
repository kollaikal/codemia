
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CallToActionSection from "@/components/CallToActionSection";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const Index = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || 
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      <main className="flex-grow w-full">
        <HeroSection />
        <div className="container mx-auto py-8 px-4 md:px-6 mt-8">
          <div className="flex flex-col items-center justify-center p-6 bg-muted/30 rounded-lg shadow-sm border border-border">
            <h2 className="text-2xl font-bold mb-4">Need our logo?</h2>
            <p className="text-muted-foreground mb-6 text-center max-w-md">
              Download our logo in high quality PNG format for your website or promotional materials.
            </p>
            <div className="flex flex-col items-center gap-6">
              <Logo size="xl" downloadable={true} />
              <p className="text-sm text-muted-foreground">Click the download button to save the logo as PNG</p>
            </div>
          </div>
        </div>
        <FeaturesSection />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
