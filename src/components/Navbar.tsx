
import { Link } from "react-router-dom";
import Logo from "./Logo";
import MobileMenu from "./navigation/MobileMenu";
import { useNavbar } from "@/hooks/useNavbar";
import NavbarContainer from "./navigation/NavbarContainer";
import DesktopNavigation from "./navigation/DesktopNavigation";
import MobileNavigation from "./navigation/MobileNavigation";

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
    <>
      <NavbarContainer isScrolled={isScrolled}>
        <Link 
          to="/" 
          className="flex items-center transition-all-200 hover:opacity-80"
        >
          <Logo size="md" />
        </Link>

        <DesktopNavigation 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          isLoggedIn={isLoggedIn}
          handleSignOut={handleSignOut}
        />

        <MobileNavigation 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          mobileMenuOpen={mobileMenuOpen}
          toggleMobileMenu={toggleMobileMenu}
        />
      </NavbarContainer>

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={mobileMenuOpen}
        isLoggedIn={isLoggedIn}
        handleSignOut={handleSignOut}
        handleClose={closeMobileMenu}
      />
    </>
  );
};

export default Navbar;
