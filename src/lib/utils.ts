
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO } from "date-fns"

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

export function getUsername(): string {
  // In a real app, this would come from authentication
  return "Student";
}
