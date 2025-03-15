
import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";

interface DesktopNavigationProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isLoggedIn: boolean;
  handleSignOut: () => Promise<void>;
}

const DesktopNavigation = ({ 
  isDarkMode, 
  toggleDarkMode, 
  isLoggedIn, 
  handleSignOut 
}: DesktopNavigationProps) => {
  return (
    <>
      {/* Desktop Navigation Links */}
      <NavLinks 
        isLoggedIn={isLoggedIn}
        className="hidden md:flex items-center space-x-1"
      />

      {/* Desktop Action Buttons */}
      <div className="hidden md:flex items-center space-x-2">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleDarkMode}
          className="rounded-full"
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        
        <NavActions isLoggedIn={isLoggedIn} handleSignOut={handleSignOut} />
      </div>
    </>
  );
};

export default DesktopNavigation;
