import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Sun, Moon, Menu, X, User, LogOut, Code } from "lucide-react";
import { isLoggedInSync } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import Logo from "./Logo";
import { DarkModeProps } from "@/types/common";

interface NavLink {
  name: string;
  path: string;
  requiresAuth?: boolean;
  hideWhenAuth?: boolean;
}

const Navbar = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(isLoggedInSync());
  const [username, setUsername] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Enhanced auth state management
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
      
      if (data.session) {
        // Get user data from localStorage or Supabase
        try {
          const userData = localStorage.getItem("codemia_user");
          if (userData) {
            const parsedData = JSON.parse(userData);
            setUsername(parsedData.name || "Student");
          }
        } catch (error) {
          console.error("Error getting user data:", error);
        }
      }
    };
    
    checkAuth();
    
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      console.log("Auth state changed:", event, !!session);
      setIsLoggedIn(!!session);
      
      if (session) {
        try {
          const userData = localStorage.getItem("codemia_user");
          if (userData) {
            const parsedData = JSON.parse(userData);
            setUsername(parsedData.name || "Student");
          }
        } catch (error) {
          console.error("Error getting user data:", error);
        }
      }
    });
    
    return () => {
      if (authListener && authListener.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast({
        title: "Signed out successfully",
        description: "You have been signed out of your account.",
      });
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
      toast({
        title: "Sign out failed",
        description: "There was a problem signing you out. Please try again.",
        variant: "destructive",
      });
    }
  };

  const navLinks: NavLink[] = [
    { name: "Home", path: "/", hideWhenAuth: true },
    { name: "Dashboard", path: "/dashboard", requiresAuth: true },
    { name: "Learn", path: "/learn", requiresAuth: true },
    { name: "Practice", path: "/practice", requiresAuth: true },
    { name: "Code Challenges", path: "/challenges", requiresAuth: true },
    { name: "About", path: "/about" },
  ];

  // Filter nav links based on auth status
  const filteredNavLinks = navLinks.filter(link => {
    if (link.requiresAuth && !isLoggedIn) return false;
    if (link.hideWhenAuth && isLoggedIn) return false;
    return true;
  });

  // Improved active path detection
  const activePath = (path: string) => {
    if (path === "/" && location.pathname !== "/") {
      return false;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 glass shadow-sm bg-background/95 backdrop-blur-md"
          : "py-5 bg-background"
      }`}
    >
      <div className="container px-4 md:px-6 flex items-center justify-between">
        <Link 
          to={isLoggedIn ? "/dashboard" : "/"} 
          className="flex items-center transition-all-200 hover:opacity-80"
        >
          <Logo size="md" />
        </Link>

        <div className="hidden md:flex items-center space-x-1">
          {filteredNavLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-md font-medium text-sm transition-all-200 ${
                activePath(link.path)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/80 hover:text-foreground hover:bg-background"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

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
          
          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <div className="text-sm font-medium mr-2">
                Welcome, {username}
              </div>
              <Link to="/profile">
                <Button variant="outline" size="sm" className="rounded-md flex items-center gap-2">
                  <User size={16} />
                  Profile
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleSignOut}
                className="rounded-md flex items-center gap-2"
              >
                <LogOut size={16} />
                Sign Out
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="sm" className="rounded-md">
                  Sign In
                </Button>
              </Link>
              
              <Link to="/register">
                <Button size="sm" className="rounded-md">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>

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

      <div
        className={`md:hidden absolute w-full bg-card/95 backdrop-blur-md border-b border-border z-40 ${
          mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } transition-all duration-300 ease-in-out`}
      >
        <div className="container px-4 py-4 flex flex-col space-y-3">
          {isLoggedIn && (
            <div className="px-4 py-2 border-b border-border mb-2">
              <div className="font-medium">Welcome, {username}</div>
            </div>
          )}
          
          {filteredNavLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-3 rounded-md font-medium text-sm ${
                activePath(link.path)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/80 hover:text-foreground hover:bg-secondary"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col pt-2 border-t border-border space-y-2">
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full rounded-md flex items-center justify-center gap-2">
                    <User size={16} />
                    Profile
                  </Button>
                </Link>
                <Button 
                  className="w-full rounded-md flex items-center justify-center gap-2"
                  onClick={() => {
                    handleSignOut();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={16} />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full rounded-md">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-md">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="pt-16 md:pt-20"></div>
    </nav>
  );
};

export default Navbar;
