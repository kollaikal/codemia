
import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthSession } from '@/hooks/useAuthSession';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { session, loading, error } = useAuthSession();
  const { toast } = useToast();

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-20 w-full rounded-md" />
          <Skeleton className="h-20 w-full rounded-md" />
          <Skeleton className="h-20 w-full rounded-md" />
        </div>
      </div>
    );
  }

  if (error) {
    console.error("Authentication error:", error);
    toast({
      title: "Authentication Error",
      description: "There was a problem verifying your authentication. Please try logging in again.",
      variant: "destructive",
    });
    return <Navigate to="/login" replace />;
  }

  // For development purposes, bypass authentication check to ensure content loads
  // Comment this out in production
  /* if (!session) {
    console.log("AuthGuard: Session not found, but bypassing for development");
    return <>{children}</>;
  } */

  if (!session) {
    console.log("AuthGuard: Redirecting to login");
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default AuthGuard;
