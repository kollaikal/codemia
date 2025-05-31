
import { type ClassValue, clsx } from "clsx";
import { format } from "date-fns";
import { twMerge } from "tailwind-merge";
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format date using the date-fns library
export function formatDate(date: Date, formatStr: string = "MMMM dd, yyyy"): string {
  return format(date, formatStr);
}

// Generate unique ID
export function uniqueId(): string {
  return Math.random().toString(36).substr(2, 9);
}

// Get user XP from local storage or return zero if not found
export const getUserXP = async (): Promise<number> => {
  try {
    // Simulate API call to get user XP
    return parseInt(localStorage.getItem("userXP") || "0", 10);
  } catch (error) {
    console.error("Error getting user XP:", error);
    return 0;
  }
};

// Add XP to user profile
export const addUserXP = (amount: number): void => {
  try {
    const currentXP = parseInt(localStorage.getItem("userXP") || "0", 10);
    const newXP = currentXP + amount;
    localStorage.setItem("userXP", newXP.toString());
    console.log(`Added ${amount} XP. New total: ${newXP}`);
  } catch (error) {
    console.error("Error adding user XP:", error);
  }
};

// Get XP amount based on difficulty level
export const getLevelXP = (difficulty: string): number => {
  switch(difficulty.toLowerCase()) {
    case "beginner":
    case "easy":
      return 100;
    case "intermediate":
    case "medium":
      return 250;
    case "advanced":
    case "hard":
      return 500;
    default:
      return 100;
  }
};

// Get username from local storage
export const getUsername = async (): Promise<string> => {
  try {
    return localStorage.getItem("username") || "Learner";
  } catch (error) {
    console.error("Error getting username:", error);
    return "Learner";
  }
};

// Check if user is logged in synchronously
export const isLoggedInSync = (): boolean => {
  return !!localStorage.getItem("loggedIn");
};

// Check if user is logged in
export const isLoggedIn = (): boolean => {
  return !!localStorage.getItem("codemia_user");
};

// Get current user from localStorage
export const getCurrentUser = async () => {
  try {
    const userData = localStorage.getItem("codemia_user");
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
};

// Get user subscription status
export const getUserSubscriptionStatus = (): string => {
  try {
    return localStorage.getItem("subscription") || "free";
  } catch (error) {
    console.error("Error getting subscription status:", error);
    return "free";
  }
};

// Get level color based on difficulty
export const getLevelColor = (level: string): string => {
  switch(level.toLowerCase()) {
    case "beginner":
    case "easy":
      return "text-green-600 bg-green-100";
    case "intermediate":
    case "medium":
      return "text-yellow-600 bg-yellow-100";
    case "advanced":
    case "hard":
      return "text-red-600 bg-red-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

// Get difficulty color
export const getDifficultyColor = (difficulty: string): string => {
  return getLevelColor(difficulty);
};

// Update user subscription type
export const updateUserSubscription = async (type: string): Promise<boolean> => {
  try {
    localStorage.setItem("subscription", type);
    return true;
  } catch (error) {
    console.error("Error updating subscription:", error);
    return false;
  }
};

// Create a subscription record
export const createSubscriptionRecord = async (planType: string, amount: string): Promise<boolean> => {
  try {
    localStorage.setItem("subscription_plan", planType);
    localStorage.setItem("subscription_amount", amount);
    return true;
  } catch (error) {
    console.error("Error creating subscription record:", error);
    return false;
  }
};
