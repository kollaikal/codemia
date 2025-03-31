
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";
import { useTheme } from "@/contexts/ThemeContext";
import AuthGuard from "@/components/AuthGuard";

const Dashboard = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  // Fallback to context if props are not provided
  const themeContext = useTheme();
  const finalToggleDarkMode = toggleDarkMode || themeContext.toggleDarkMode;
  const finalIsDarkMode = isDarkMode !== undefined ? isDarkMode : themeContext.isDarkMode;
  
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={finalToggleDarkMode} isDarkMode={finalIsDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <p>Your personalized dashboard will be shown here.</p>
          </div>
        </main>
        
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default Dashboard;
