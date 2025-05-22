
import { useState, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

export function useAuthSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    
    // Set up auth state listener first
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (mounted) {
          console.log("Auth state changed", session ? "authenticated" : "unauthenticated");
          setSession(session);
          setLoading(false);
          
          // If authentication was successful and there's a redirect parameter
          if (session) {
            const urlParams = new URLSearchParams(window.location.search);
            const redirectTo = urlParams.get('redirect');
            
            if (redirectTo) {
              console.log("Redirecting to:", decodeURIComponent(redirectTo));
              window.location.href = decodeURIComponent(redirectTo);
            } else if (window.location.pathname === '/login' || window.location.pathname === '/register') {
              console.log("User is logged in, redirecting to dashboard");
              window.location.href = '/dashboard';
            }
          }
        }
      }
    );

    // Then check for initial session
    const getInitialSession = async () => {
      try {
        console.log("Fetching initial session");
        const { data, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error("Error getting session:", error.message);
          if (mounted) {
            setError(error);
            setLoading(false);
          }
          return;
        }

        if (mounted) {
          console.log("Initial session fetched", data.session ? "authenticated" : "unauthenticated");
          setSession(data.session);
          setLoading(false);
          
          // If authenticated, redirect from login/register pages to dashboard
          if (data.session && (window.location.pathname === '/login' || window.location.pathname === '/register')) {
            console.log("User is already logged in, redirecting to dashboard");
            window.location.href = '/dashboard';
          }
        }
      } catch (err) {
        console.error("Unexpected auth error:", err);
        if (mounted) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setLoading(false);
        }
      }
    };

    getInitialSession();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return { session, loading, error };
}
