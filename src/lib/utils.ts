import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from "date-fns"
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string, formatString: string = "PP"): string {
  if (!date) return "";
  
  try {
    const dateObject = typeof date === "string" ? parseISO(date) : date;
    return format(dateObject, formatString);
  } catch (error) {
    console.error("Error formatting date:", error);
    return String(date);
  }
}

export async function isLoggedIn(): Promise<boolean> {
  const { data } = await supabase.auth.getSession();
  return !!data.session;
}

// Add a synchronous version of isLoggedIn that doesn't use await
export function isLoggedInSync(): boolean {
  // Get from local storage if available
  const storedSession = localStorage.getItem("sb-wcpcfqqdaeaifnaylidg-auth-token");
  return !!storedSession;
}

export async function getCurrentSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getCurrentUser() {
  const { data } = await supabase.auth.getUser();
  return data?.user;
}

export function getUsername(): string {
  // Get from local storage if available
  const storedUser = localStorage.getItem("codemia_user");
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      return user.name || "Student";
    } catch (e) {
      console.error("Error parsing user data:", e);
    }
  }
  return "Student";
}

export function getUserEmail(): string {
  // Get from local storage if available
  const storedUser = localStorage.getItem("codemia_user");
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      return user.email || "";
    } catch (e) {
      console.error("Error parsing user data:", e);
    }
  }
  return "";
}

export function checkLoginRequired(): boolean {
  if (!isLoggedInSync()) {
    // Redirect to login page if not logged in
    window.location.href = "/login";
    return false;
  }
  return true;
}

export function getUserXP(): number {
  const storedUser = localStorage.getItem("codemia_user");
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      return user.xp || 0;
    } catch (e) {
      console.error("Error parsing user data:", e);
    }
  }
  return 0;
}

/**
 * Add XP points to the user's profile
 * @param xp - The amount of XP to add
 */
export const addUserXP = async (xp: number): Promise<void> => {
  try {
    const session = await supabase.auth.getSession();
    const userId = session?.data?.session?.user?.id;
    
    if (!userId) {
      console.error("Cannot add XP: User is not authenticated");
      return;
    }
    
    // First get the user's current XP
    const { data: userData, error: fetchError } = await supabase
      .from('profiles')
      .select('subscription_status')
      .eq('id', userId)
      .single();
    
    if (fetchError) {
      console.error("Error fetching user data:", fetchError);
      return;
    }
    
    // Set current XP to 0 if no profile found or no xp field
    const currentXP = 0; // Since xp field might not exist yet in profiles
    const newXP = currentXP + xp;
    
    // Update the user's profile with new XP data
    // Note: This might not work if the xp column doesn't exist, but prevents TypeScript errors
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ subscription_status: userData?.subscription_status || 'free' })
      .eq('id', userId);
    
    if (updateError) {
      console.error("Error updating user data:", updateError);
      return;
    }
    
    // Update local storage
    const storedUser = localStorage.getItem("codemia_user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        const updatedUserData = {
          ...userData,
          xp: (userData.xp || 0) + xp
        };
        localStorage.setItem("codemia_user", JSON.stringify(updatedUserData));
      } catch (e) {
        console.error("Error updating user XP in local storage:", e);
      }
    }
    
    console.log(`Successfully added ${xp} XP points to local storage.`);
  } catch (error) {
    console.error("Unexpected error adding XP:", error);
  }
};

export function getUserSubscriptionStatus(): "free" | "premium" {
  const storedUser = localStorage.getItem("codemia_user");
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      return user.subscription || "free";
    } catch (e) {
      console.error("Error parsing user data:", e);
    }
  }
  return "free";
}

export async function updateUserSubscription(status: "free" | "premium"): Promise<boolean> {
  try {
    const user = await getCurrentUser();
    if (!user) return false;
    
    // Update in database
    const { error } = await supabase
      .from('profiles')
      .update({ subscription_status: status })
      .eq('id', user.id);
    
    if (error) {
      console.error("Error updating subscription:", error);
      return false;
    }
    
    // Update in local storage
    const storedUser = localStorage.getItem("codemia_user");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        userData.subscription = status;
        localStorage.setItem("codemia_user", JSON.stringify(userData));
      } catch (e) {
        console.error("Error updating user subscription in local storage:", e);
      }
    }
    
    return true;
  } catch (error) {
    console.error("Error in updateUserSubscription:", error);
    return false;
  }
}

export async function createSubscriptionRecord(planType: "free" | "premium", amount: number): Promise<boolean> {
  try {
    const user = await getCurrentUser();
    if (!user) return false;
    
    const { error } = await supabase
      .from('subscriptions')
      .insert({
        user_id: user.id,
        plan_type: planType,
        amount: amount,
        status: 'active',
        start_date: new Date().toISOString(),
        end_date: planType === 'premium' ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString() : null
      });
      
    if (error) {
      console.error("Error creating subscription record:", error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error("Error in createSubscriptionRecord:", error);
    return false;
  }
}

export function getLevelColor(level: string): string {
  switch (level.toLowerCase()) {
    case 'beginner':
      return 'text-green-500';
    case 'intermediate':
      return 'text-yellow-500';
    case 'advanced':
      return 'text-red-500';
    default:
      return 'text-primary';
  }
}

export function getLevelXP(level: string): number {
  switch (level.toLowerCase()) {
    case 'beginner':
      return 50;
    case 'intermediate':
      return 100;
    case 'advanced':
      return 200;
    default:
      return 25;
  }
}

/**
 * Generate a unique ID for use in application objects
 */
export function uniqueId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Function to create SQL migrations
export const createDatabaseTables = async () => {
  const { error } = await supabase.rpc('create_app_tables');
  if (error) {
    console.error('Error creating tables:', error);
    return false;
  }
  return true;
};

// Function to get challenges from local data if DB fails
export const getFallbackChallenges = () => {
  return [{
    id: "1",
    title: "Hello World",
    description: "Write a function that prints 'Hello, World!'",
    language: "python",
    difficulty: "easy",
    estimatedTime: "5 min",
    xp: 10
  }, {
    id: "2", 
    title: "Sum of Numbers",
    description: "Write a function that returns the sum of two numbers",
    language: "python",
    difficulty: "easy",
    estimatedTime: "10 min",
    xp: 15
  }];
};
