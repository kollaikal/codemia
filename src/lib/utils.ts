
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isLoggedIn = (): boolean => {
  // Check for auth data in localStorage
  try {
    const session = localStorage.getItem("sb-wcpcfqqdaeaifnaylidg-auth-token");
    return !!session;
  } catch (e) {
    return false;
  }
};

export const isLoggedInSync = (): boolean => {
  return isLoggedIn();
};

// Get difficulty color for badges
export function getDifficultyColor(level: string): string {
  switch (level.toLowerCase()) {
    case "beginner":
      return "text-green-500 border-green-500";
    case "intermediate":
      return "text-blue-500 border-blue-500";
    case "advanced":
      return "text-orange-500 border-orange-500";
    case "expert":
      return "text-red-500 border-red-500";
    default:
      return "text-primary border-primary";
  }
}

// Get color for level badges
export function getLevelColor(level: string): string {
  return getDifficultyColor(level);
}

// Utility function for getting current user
export function getCurrentUser() {
  try {
    const sessionStr = localStorage.getItem("sb-wcpcfqqdaeaifnaylidg-auth-token");
    if (!sessionStr) return null;
    
    const session = JSON.parse(sessionStr);
    return session?.user || null;
  } catch (e) {
    console.error('Error getting current user:', e);
    return null;
  }
}

// Format date utility
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }).format(date);
}

// Get username from user object
export function getUsername(user: any): string {
  if (!user) return "User";
  return user.user_metadata?.full_name || user.email?.split('@')[0] || "User";
}

// For generating unique IDs
export function uniqueId(prefix: string = ''): string {
  return `${prefix}${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 9)}`;
}

// XP related functions
export function addUserXP(userId: string, amount: number): Promise<void> {
  console.log(`Adding ${amount} XP to user ${userId}`);
  // This would normally save to Supabase
  return Promise.resolve();
}

export async function getUserXP(userId: string): Promise<number> {
  // This would normally fetch from Supabase
  return Promise.resolve(250);
}

export function getLevelXP(level: number): number {
  // Basic formula for XP needed per level
  return level * 100;
}

// Subscription related utilities
export async function getUserSubscriptionStatus(userId?: string): Promise<string> {
  // This would normally fetch from Supabase
  return Promise.resolve('free');
}

export function updateUserSubscription(userId: string, plan: string): Promise<void> {
  console.log(`Updating subscription for user ${userId} to ${plan}`);
  // This would normally save to Supabase
  return Promise.resolve();
}

export function createSubscriptionRecord(userId: string, plan: string): Promise<void> {
  console.log(`Creating subscription record for user ${userId} with plan ${plan}`);
  // This would normally save to Supabase
  return Promise.resolve();
}

// Login check with automatic redirect
export function checkLoginRequired(): boolean {
  if (!isLoggedIn()) {
    window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
    return false;
  }
  return true;
}

// Helper to convert Promise<number> to number safely for comparisons
export async function resolvePromiseValue<T>(promise: Promise<T> | T): Promise<T> {
  if (promise instanceof Promise) {
    return await promise;
  }
  return promise;
}
