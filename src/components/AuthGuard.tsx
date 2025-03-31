
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard = ({ children }: AuthGuardProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        
        if (!data.session) {
          console.log("No session found, redirecting to login", location.pathname);
          // Only show toast and redirect if not already on login/register page
          if (
            !location.pathname.includes('/login') && 
            !location.pathname.includes('/register') &&
            !location.pathname.includes('/') && 
            !location.pathname.includes('/about')
          ) {
            toast({
              title: "Authentication Required",
              description: "Please log in to access this feature.",
              variant: "destructive",
            });
            
            // Store the current URL to redirect back after login
            localStorage.setItem("redirect_after_login", location.pathname);
            
            // Redirect to login page
            navigate("/login");
          } else {
            // If already on a public page, just mark as not authenticated
            setIsAuthenticated(false);
            setIsLoading(false);
          }
        } else {
          console.log("Session found, user is authenticated");
          setIsAuthenticated(true);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Auth check error:", error);
        toast({
          title: "Authentication Error",
          description: "There was a problem checking your login status.",
          variant: "destructive",
        });
        navigate("/login");
      }
    };

    checkAuth();

    // Set up auth listener
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      console.log("Auth state changed:", event, session ? "session exists" : "no session");
      
      if (event === 'SIGNED_IN' && session) {
        setIsAuthenticated(true);
        setIsLoading(false);
        
        // Check if we should redirect after login
        const redirectPath = localStorage.getItem("redirect_after_login");
        if (redirectPath) {
          localStorage.removeItem("redirect_after_login");
          navigate(redirectPath);
        }
      } else if (event === 'SIGNED_OUT') {
        setIsAuthenticated(false);
        setIsLoading(false);
        
        // Only redirect if on a protected page
        if (
          !location.pathname.includes('/login') && 
          !location.pathname.includes('/register') &&
          !location.pathname.includes('/') && 
          !location.pathname.includes('/about')
        ) {
          navigate("/login");
        }
      }
    });

    return () => {
      // Clean up the subscription
      if (authListener && authListener.subscription) {
        authListener.subscription.unsubscribe();
      }
    };
  }, [navigate, toast, location.pathname]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2">Checking authentication...</span>
      </div>
    );
  }

  // For public pages or authenticated users, render children
  return <>{children}</>;
};

export default AuthGuard;
