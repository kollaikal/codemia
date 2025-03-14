
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoggedIn()) {
      toast({
        title: "Authentication Required",
        description: "Please log in to access this feature.",
        variant: "destructive",
      });
      
      // Store the current URL to redirect back after login
      localStorage.setItem("redirect_after_login", window.location.pathname);
      
      // Redirect to login page
      navigate("/login");
    }
  }, [navigate, toast]);

  // Only render children if logged in
  return isLoggedIn() ? <>{children}</> : null;
};

export default AuthGuard;
