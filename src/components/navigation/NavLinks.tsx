
import { Link, useLocation } from "react-router-dom";

interface NavLinksProps {
  isLoggedIn: boolean;
  handleMobileMenuClose?: () => void;
  className?: string;
}

const NavLinks = ({ isLoggedIn, handleMobileMenuClose, className = "" }: NavLinksProps) => {
  const location = useLocation();
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Learn", path: "/learn" },
    { name: "Practice", path: "/practice", requiresAuth: true },
    { name: "Leaderboard", path: "/leaderboard" },
  ];

  const filteredNavLinks = navLinks.filter(link => {
    if (link.requiresAuth && !isLoggedIn) return false;
    return true;
  });

  const activePath = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className={className}>
      {filteredNavLinks.map((link) => (
        <Link
          key={link.path}
          to={isLoggedIn || !link.requiresAuth ? link.path : "/login"}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-all-200 ${
            activePath(link.path)
              ? "text-primary bg-primary/10"
              : "text-foreground/80 hover:text-foreground hover:bg-background"
          }`}
          onClick={handleMobileMenuClose}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
};

export default NavLinks;
