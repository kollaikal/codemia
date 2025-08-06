
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CallToActionSection from "@/components/CallToActionSection";
import Footer from "@/components/Footer";
import InternalTutorials from "@/components/InternalTutorials";
import { DarkModeProps } from "@/types/common";
import { useTheme } from "@/contexts/ThemeContext";
import { testSupabaseConnection, testSupabaseAuth } from "@/integrations/supabase/test-connection";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

const Index = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  
  useEffect(() => {
    // Test Supabase connection on page load
    const runSupabaseTest = async () => {
      try {
        const connectionTest = await testSupabaseConnection();
        if (!connectionTest.success) {
          console.error("Supabase connection issue detected:", connectionTest.error);
          toast({
            title: "Connection Issue",
            description: "There seems to be a problem with the Supabase connection. Some features may not work correctly.",
            variant: "destructive",
          });
        }
        
        const authTest = await testSupabaseAuth();
        console.log("Auth status:", authTest);
      } catch (error) {
        console.error("Error testing Supabase:", error);
      }
    };
    
    runSupabaseTest();
    
    // Simulate content loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [toast]);
  
  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden">
      <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
      <main className="flex-grow w-full mt-16 pb-8">
        <HeroSection />
        <FeaturesSection />
        <InternalTutorials />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Index;
