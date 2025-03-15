
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Menu, X } from "lucide-react";
import Logo from "./Logo";
import NavLinks from "./navigation/NavLinks";
import NavActions from "./navigation/NavActions";
import MobileMenu from "./navigation/MobileMenu";
import { useNavbar } from "@/hooks/useNavbar";

interface NavbarProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
}

const Navbar = ({ toggleDarkMode, isDarkMode }: NavbarProps) => {
  const {
    isScrolled,
    mobileMenuOpen,
    isLoggedIn,
    toggleMobileMenu,
    closeMobileMenu,
    handleSignOut
  } = useNavbar();

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 glass shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container px-4 md:px-6 flex items-center justify-between">
        <Link 
          to="/" 
          className="flex items-center transition-all-200 hover:opacity-80"
        >
          <Logo size="md" />
        </Link>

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

        {/* Mobile Header Controls */}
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
      </div>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={mobileMenuOpen}
        isLoggedIn={isLoggedIn}
        handleSignOut={handleSignOut}
        handleClose={closeMobileMenu}
      />
    </nav>
  );
};

export default Navbar;
