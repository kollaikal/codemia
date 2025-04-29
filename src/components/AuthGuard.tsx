
import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthSession } from '@/hooks/useAuthSession';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Shield, Loader2 } from 'lucide-react';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { session, loading, error } = useAuthSession();
  const { toast } = useToast();
  const location = useLocation();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Add some logging to help debug authentication issues
  useEffect(() => {
    if (loading) {
      console.log("AuthGuard: Loading session...");
    } else if (error) {
      console.error("AuthGuard: Error loading session", error);
    } else {
      console.log("AuthGuard: Session loaded", session ? "authenticated" : "not authenticated");
    }
  }, [loading, session, error]);

  // Show auth error toast only once
  useEffect(() => {
    if (error) {
      console.error("Authentication error:", error);
      toast({
        title: "Authentication Error",
        description: "There was a problem verifying your authentication. Please try logging in again.",
        variant: "destructive",
      });
      setIsRedirecting(true);
    }
  }, [error, toast]);

  // Show session expired toast
  useEffect(() => {
    if (!loading && !error && !session) {
      console.log("AuthGuard: User not authenticated, redirecting to login");
      toast({
        title: "Authentication Required",
        description: "Please sign in to access this page.",
        variant: "default",
      });
      setIsRedirecting(true);
    }
  }, [loading, error, session, toast]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6 text-center">
          <div className="mx-auto h-12 w-12 text-primary animate-pulse">
            <Shield className="h-12 w-12" />
          </div>
          <h2 className="text-2xl font-semibold">Verifying access</h2>
          <p className="text-muted-foreground">Please wait while we check your credentials...</p>
          <div className="space-y-4">
            <Skeleton className="h-4 w-3/4 mx-auto" />
            <Skeleton className="h-12 w-full rounded-md" />
            <Skeleton className="h-12 w-full rounded-md" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !session) {
    // Ensure we include the current path as a redirect parameter
    const currentPath = encodeURIComponent(location.pathname + location.search);
    return (
      <Navigate 
        to={`/login?redirect=${currentPath}`} 
        replace 
        state={{ from: location }} 
      />
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
