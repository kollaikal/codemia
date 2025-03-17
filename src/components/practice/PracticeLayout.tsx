
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";

interface PracticeLayoutProps extends DarkModeProps {
  children: ReactNode;
}

const PracticeLayout = ({ 
  children, 
  toggleDarkMode, 
  isDarkMode 
}: PracticeLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-7xl">
          {children}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PracticeLayout;
