
import { supabase } from "./client";

// Simple function to test Supabase connection
export const testSupabaseConnection = async () => {
  try {
    console.log("Testing Supabase connection...");
    
    // Try a simple query to check if connection works
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .limit(1);
      
    if (error) {
      console.error("Supabase connection test failed:", error);
      return { success: false, error: error.message };
    }
    
    console.log("Supabase connection test successful:", data);
    return { success: true, data };
  } catch (err) {
    console.error("Unexpected error testing Supabase connection:", err);
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
};

// Export a function to test authentication specifically
export const testSupabaseAuth = async () => {
  try {
    console.log("Testing Supabase auth...");
    
    // Check if there's an active session
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error("Supabase auth test failed:", error);
      return { success: false, error: error.message };
    }
    
    console.log("Supabase auth test:", data.session ? "User is logged in" : "No active session");
    return { 
      success: true, 
      isLoggedIn: !!data.session,
      sessionData: data.session 
    };
  } catch (err) {
    console.error("Unexpected error testing Supabase auth:", err);
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
};
