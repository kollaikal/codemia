
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";

interface MobileMenuProps {
  isOpen: boolean;
  isLoggedIn: boolean;
  handleSignOut: () => Promise<void>;
  handleClose: () => void;
}

const MobileMenu = ({ isOpen, isLoggedIn, handleSignOut, handleClose }: MobileMenuProps) => {
  return (
    <div
      className={`md:hidden absolute w-full bg-card/95 backdrop-blur-md border-b border-border ${
        isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      } transition-all duration-300 ease-in-out`}
    >
      <div className="container px-4 py-4 flex flex-col space-y-3">
        <NavLinks 
          isLoggedIn={isLoggedIn} 
          handleMobileMenuClose={handleClose} 
          className="flex flex-col space-y-3"
        />
        
        <div className="flex flex-col pt-2 border-t border-border space-y-2">
          <NavActions 
            isLoggedIn={isLoggedIn} 
            handleSignOut={handleSignOut} 
            handleMobileMenuClose={handleClose}
            className={isLoggedIn ? "flex flex-col space-y-2" : "flex flex-col space-y-2"}
          />
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
