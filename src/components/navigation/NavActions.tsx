
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, LogOut } from "lucide-react";

interface NavActionsProps {
  isLoggedIn: boolean;
  handleSignOut: () => Promise<void>;
  handleMobileMenuClose?: () => void;
  className?: string;
}

const NavActions = ({ isLoggedIn, handleSignOut, handleMobileMenuClose, className = "" }: NavActionsProps) => {
  return (
    <div className={className}>
      {isLoggedIn ? (
        <div className="flex items-center space-x-2">
          <Link to="/profile" className={handleMobileMenuClose ? "w-full" : ""} onClick={handleMobileMenuClose}>
            <Button 
              variant="outline" 
              size="sm" 
              className={`rounded-md flex items-center gap-2 ${handleMobileMenuClose ? "w-full justify-center" : ""}`}
            >
              <User size={16} />
              Profile
            </Button>
          </Link>
          <Button 
            variant={handleMobileMenuClose ? "default" : "ghost"}
            size="sm" 
            onClick={() => {
              handleSignOut();
              if (handleMobileMenuClose) handleMobileMenuClose();
            }}
            className={`rounded-md flex items-center gap-2 ${handleMobileMenuClose ? "w-full justify-center" : ""}`}
          >
            <LogOut size={16} />
            Sign Out
          </Button>
        </div>
      ) : (
        <>
          <Link 
            to="/login" 
            className={handleMobileMenuClose ? "w-full" : ""} 
            onClick={handleMobileMenuClose}
          >
            <Button 
              variant="outline" 
              size="sm" 
              className={`rounded-md ${handleMobileMenuClose ? "w-full" : ""}`}
            >
              Sign In
            </Button>
          </Link>
          
          <Link 
            to="/signup" 
            className={handleMobileMenuClose ? "w-full" : ""} 
            onClick={handleMobileMenuClose}
          >
            <Button 
              size="sm" 
              className={`rounded-md ${handleMobileMenuClose ? "w-full" : ""}`}
            >
              Sign Up
            </Button>
          </Link>
        </>
      )}
    </div>
  );
};

export default NavActions;
