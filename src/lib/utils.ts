
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isLoggedInSync = (): boolean => {
  // Check for auth data in localStorage
  try {
    const session = localStorage.getItem("sb-wcpcfqqdaeaifnaylidg-auth-token");
    return !!session;
  } catch (e) {
    return false;
  }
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
