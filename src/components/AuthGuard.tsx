
import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Shield } from 'lucide-react';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { user, session, isLoading } = useAuth();
  const { toast } = useToast();
  const location = useLocation();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Add some logging to help debug authentication issues
  useEffect(() => {
    if (isLoading) {
      console.log("AuthGuard: Loading session...");
    } else {
      console.log("AuthGuard: Session loaded", session ? "authenticated" : "not authenticated");
    }
  }, [isLoading, session]);

  // Show session expired toast only once
  useEffect(() => {
    if (!isLoading && !session && !isRedirecting) {
      console.log("AuthGuard: User not authenticated, redirecting to login");
      toast({
        title: "Authentication Required",
        description: "Please sign in to access this page.",
        variant: "default",
      });
      setIsRedirecting(true);
    }
  }, [isLoading, session, toast, isRedirecting]);

  if (isLoading) {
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

  if (!session) {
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
