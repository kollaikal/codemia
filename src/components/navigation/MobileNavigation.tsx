
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu, X } from "lucide-react";

interface MobileNavigationProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  mobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
}

const MobileNavigation = ({ 
  isDarkMode, 
  toggleDarkMode, 
  mobileMenuOpen, 
  toggleMobileMenu
}: MobileNavigationProps) => {
  return (
    <div className="flex md:hidden items-center space-x-2">
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleDarkMode}
        className="rounded-full"
        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
      </Button>
      
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={toggleMobileMenu}
        className="rounded-full"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </Button>
    </div>
  );
};

export default MobileNavigation;
