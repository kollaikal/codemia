import { uniqueId } from "@/lib/utils";

export interface TestCase {
  input: string;
  expectedOutput: string;
  hidden?: boolean;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  language: "python" | "typescript" | "c" | "cpp" | "javascript";
  category?: string;
  initialCode: string;
  testCases: TestCase[];
  isPremium: boolean;
  xpReward: number;
  database?: string;
  exampleInput?: string;
  exampleOutput?: string;
}

export interface ChallengeData {
  id: string;
  title: string;
  description: string;
  language: "python" | "sql";
  difficulty: "easy" | "medium" | "hard";
  initialCode: string;
  testCases: TestCase[];
  hints?: string[];
  examples?: string;
  solution?: string;
  isPremium: boolean;
  type?: "weekly" | "competitive" | "interview";
}

// Define challenge templates
const pythonChallenges: Challenge[] = [
  {
    id: uniqueId(),
    title: "String Reversal",
    description: "Write a function `reverse_string(s)` that takes a string as input and returns the string reversed.\n\nFor example, if the input is 'hello', the output should be 'olleh'.",
    difficulty: "easy",
    language: "python",
    category: "Strings",
    initialCode: "def reverse_string(s):\n    # Write your code here\n    pass\n\n# Test your function\nprint(reverse_string('hello'))",
    testCases: [
      { input: "hello", expectedOutput: "olleh" },
      { input: "python", expectedOutput: "nohtyp" },
      { input: "racecar", expectedOutput: "racecar" },
    ],
    isPremium: false,
    xpReward: 10,
    exampleInput: "hello",
    exampleOutput: "olleh"
  },
  {
    id: uniqueId(),
    title: "Factorial Calculator",
    description: "Write a function `factorial(n)` that calculates the factorial of a non-negative integer n.\n\nFactorial is the product of all positive integers less than or equal to n. For example, factorial of 5 is 5! = 5 × 4 × 3 × 2 × 1 = 120.",
    difficulty: "easy",
    language: "python",
    category: "Recursion",
    initialCode: "def factorial(n):\n    # Write your code here\n    pass\n\n# Test your function\nprint(factorial(5))",
    testCases: [
      { input: "5", expectedOutput: "120" },
      { input: "0", expectedOutput: "1" },
      { input: "10", expectedOutput: "3628800" },
    ],
    isPremium: false,
    xpReward: 10,
    exampleInput: "5",
    exampleOutput: "120"
  },
  {
    id: uniqueId(),
    title: "Prime Number Checker",
    description: "Write a function `is_prime(n)` that determines if a given number is prime.\n\nA prime number is a natural number greater than 1 that is only divisible by 1 and itself.",
    difficulty: "medium",
    language: "python",
    category: "Number Theory",
    initialCode: "def is_prime(n):\n    # Write your code here\n    pass\n\n# Test your function\nprint(is_prime(7))  # Should return True\nprint(is_prime(4))  # Should return False",
    testCases: [
      { input: "7", expectedOutput: "True" },
      { input: "4", expectedOutput: "False" },
      { input: "1", expectedOutput: "False" },
      { input: "29", expectedOutput: "True" },
    ],
    isPremium: false,
    xpReward: 25,
    exampleInput: "7",
    exampleOutput: "True"
  },
  {
    id: uniqueId(),
    title: "Fibonacci Sequence",
    description: "Write a function `fibonacci(n)` that returns the nth number in the Fibonacci sequence.\n\nIn the Fibonacci sequence, each number is the sum of the two preceding ones, starting from 0 and 1. That is, F(0) = 0, F(1) = 1, F(2) = 1, F(3) = 2, F(4) = 3, F(5) = 5, and so on.",
    difficulty: "medium",
    language: "python",
    category: "Dynamic Programming",
    initialCode: "def fibonacci(n):\n    # Write your code here\n    pass\n\n# Test your function\nprint(fibonacci(6))  # Should return 8",
    testCases: [
      { input: "6", expectedOutput: "8" },
      { input: "0", expectedOutput: "0" },
      { input: "10", expectedOutput: "55" },
    ],
    isPremium: false,
    xpReward: 25,
    exampleInput: "6",
    exampleOutput: "8"
  },
  {
    id: uniqueId(),
    title: "Anagram Checker",
    description: "Write a function `is_anagram(s1, s2)` that determines if two strings are anagrams of each other.\n\nAn anagram is a word or phrase formed by rearranging the letters of a different word or phrase, using all the original letters exactly once.",
    difficulty: "medium",
    language: "python",
    category: "Strings",
    initialCode: "def is_anagram(s1, s2):\n    # Write your code here\n    pass\n\n# Test your function\nprint(is_anagram('listen', 'silent'))  # Should return True\nprint(is_anagram('hello', 'world'))  # Should return False",
    testCases: [
      { input: "listen, silent", expectedOutput: "True" },
      { input: "hello, world", expectedOutput: "False" },
      { input: "anagram, nagaram", expectedOutput: "True" },
    ],
    isPremium: false,
    xpReward: 25,
    exampleInput: "listen, silent",
    exampleOutput: "True"
  },
  {
    id: uniqueId(),
    title: "Binary Search Implementation",
    description: "Write a function `binary_search(arr, target)` that implements the binary search algorithm to find a target value in a sorted array.\n\nThe function should return the index of the target if found, or -1 if not found.",
    difficulty: "hard",
    language: "python",
    category: "Searching Algorithms",
    initialCode: "def binary_search(arr, target):\n    # Write your code here\n    pass\n\n# Test your function\narr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nprint(binary_search(arr, 7))  # Should return 6",
    testCases: [
      { input: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7", expectedOutput: "6" },
      { input: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 11", expectedOutput: "-1" },
      { input: "[1, 3, 5, 7, 9], 5", expectedOutput: "2" },
    ],
    isPremium: false,
    xpReward: 50,
    exampleInput: "[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 7",
    exampleOutput: "6"
  },
  {
    id: uniqueId(),
    title: "Valid Parentheses",
    description: "Write a function `is_valid_parentheses(s)` that determines if a string of parentheses is valid.\n\nA string of parentheses is valid if:\n- Open brackets must be closed by the same type of brackets.\n- Open brackets must be closed in the correct order.\n- Every close bracket has a corresponding open bracket of the same type.",
    difficulty: "hard",
    language: "python",
    category: "Stack",
    initialCode: "def is_valid_parentheses(s):\n    # Write your code here\n    pass\n\n# Test your function\nprint(is_valid_parentheses('()[]{}'))  # Should return True\nprint(is_valid_parentheses('([)]'))  # Should return False",
    testCases: [
      { input: "()[]{}", expectedOutput: "True" },
      { input: "([)]", expectedOutput: "False" },
      { input: "{[]}", expectedOutput: "True" },
      { input: "((", expectedOutput: "False" },
    ],
    isPremium: false,
    xpReward: 50,
    exampleInput: "()[]{}", 
    exampleOutput: "True"
  }
];

// SQL challenges removed - system now focuses on programming languages
const sqlChallenges: Challenge[] = [];

// Generate more challenges by combining templates with variations
export const getRandomChallenge = (
  language: "python" | "typescript" | "c" | "cpp" | "javascript", 
  difficulty: "easy" | "medium" | "hard", 
  includesPremium: boolean = false
): Challenge => {
  const challengePool = pythonChallenges; // Only Python challenges for now
  
  // Filter challenges by difficulty
  const filteredChallenges = challengePool.filter(c => 
    c.difficulty === difficulty && (includesPremium || !c.isPremium)
  );
  
  if (filteredChallenges.length === 0) {
    // Fallback to any challenge of the correct language if no matches
    const anyDifficultyChallenges = challengePool.filter(c => 
      includesPremium || !c.isPremium
    );
    
    if (anyDifficultyChallenges.length === 0) {
      // If still empty, return the first challenge from the original pool
      return challengePool[0];
    }
    
    return anyDifficultyChallenges[Math.floor(Math.random() * anyDifficultyChallenges.length)];
  }
  
  return filteredChallenges[Math.floor(Math.random() * filteredChallenges.length)];
};

export const getChallengeStats = (isPremium: boolean): { 
  availableCount: number; 
  totalCount: number; 
  freeCount: number; 
  premiumCount: number; 
} => {
  const allChallenges = pythonChallenges; // Only Python challenges for now
  const freeCount = allChallenges.filter(c => !c.isPremium).length;
  const premiumCount = allChallenges.filter(c => c.isPremium).length;
  
  return {
    availableCount: isPremium ? freeCount + premiumCount : freeCount,
    totalCount: freeCount + premiumCount,
    freeCount,
    premiumCount
  };
};
