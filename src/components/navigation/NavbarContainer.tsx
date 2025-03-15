
import { ReactNode } from "react";

interface NavbarContainerProps {
  isScrolled: boolean;
  children: ReactNode;
}

const NavbarContainer = ({ isScrolled, children }: NavbarContainerProps) => {
  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 glass shadow-sm bg-background/80 backdrop-blur-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container px-4 md:px-6 flex items-center justify-between">
        {children}
      </div>
    </nav>
  );
};

export default NavbarContainer;
