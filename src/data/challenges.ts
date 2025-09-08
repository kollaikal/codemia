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

const sqlChallenges: Challenge[] = [
  {
    id: uniqueId(),
    title: "Basic SELECT Query",
    description: "Write a SQL query to select all employees from the 'employees' table who earn more than $50,000 per year.",
    difficulty: "easy",
    language: "sql",
    category: "Basic Queries",
    database: "company_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "employees table with columns: id, name, salary", 
        expectedOutput: "All employees with salary > 50000" 
      }
    ],
    isPremium: false,
    xpReward: 10,
    exampleInput: "employees table with columns: id, name, salary",
    exampleOutput: "SELECT * FROM employees WHERE salary > 50000;"
  },
  {
    id: uniqueId(),
    title: "ORDER BY Clause",
    description: "Write a SQL query to select all products from the 'products' table and sort them by price in descending order.",
    difficulty: "easy",
    language: "sql",
    category: "Sorting",
    database: "store_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "products table with columns: id, name, price, category", 
        expectedOutput: "All products sorted by price in descending order" 
      }
    ],
    isPremium: false,
    xpReward: 10,
    exampleInput: "products table with columns: id, name, price, category",
    exampleOutput: "SELECT * FROM products ORDER BY price DESC;"
  },
  {
    id: uniqueId(),
    title: "JOIN Operation",
    description: "Write a SQL query to join the 'orders' and 'customers' tables to find all orders with customer information. Match orders.customer_id with customers.id.",
    difficulty: "medium",
    language: "sql",
    category: "Joins",
    database: "store_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "orders table (id, customer_id, order_date, total) and customers table (id, name, email)", 
        expectedOutput: "Joined results with order and customer information" 
      }
    ],
    isPremium: false,
    xpReward: 25,
    exampleInput: "orders table (id, customer_id, order_date, total) and customers table (id, name, email)",
    exampleOutput: "SELECT o.*, c.name, c.email FROM orders o JOIN customers c ON o.customer_id = c.id;"
  },
  {
    id: uniqueId(),
    title: "GROUP BY with Aggregation",
    description: "Write a SQL query to find the average order value per product category from the 'orders' table, showing only categories with more than 5 orders.",
    difficulty: "medium",
    language: "sql",
    category: "Aggregation",
    database: "store_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "orders table with columns: id, category, order_value", 
        expectedOutput: "Average order value by category for categories with >5 orders" 
      }
    ],
    isPremium: false,
    xpReward: 25,
    exampleInput: "orders table with columns: id, category, order_value",
    exampleOutput: "SELECT category, AVG(order_value) as average_value FROM orders GROUP BY category HAVING COUNT(*) > 5;"
  },
  {
    id: uniqueId(),
    title: "Subqueries",
    description: "Write a SQL query to find all employees who earn more than the average salary using a subquery.",
    difficulty: "hard",
    language: "sql",
    category: "Subqueries",
    database: "company_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "employees table with columns: id, name, salary, department", 
        expectedOutput: "Employees with salary > average salary" 
      }
    ],
    isPremium: false,
    xpReward: 50,
    exampleInput: "employees table with columns: id, name, salary, department",
    exampleOutput: "SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);"
  },
  {
    id: uniqueId(),
    title: "Window Functions",
    description: "Write a SQL query to rank employees within each department based on their salary using window functions.",
    difficulty: "hard",
    language: "sql",
    category: "Window Functions",
    database: "company_db",
    initialCode: "-- Write your SQL query here\n",
    testCases: [
      { 
        input: "employees table with columns: id, name, salary, department", 
        expectedOutput: "Employee rankings within each department" 
      }
    ],
    isPremium: false,
    xpReward: 50,
    exampleInput: "employees table with columns: id, name, salary, department",
    exampleOutput: "SELECT name, department, salary, RANK() OVER (PARTITION BY department ORDER BY salary DESC) as rank FROM employees;"
  }
];

// Generate more challenges by combining templates with variations
export const getRandomChallenge = (
  language: "python" | "sql", 
  difficulty: "easy" | "medium" | "hard", 
  includesPremium: boolean = false
): Challenge => {
  const challengePool = language === "python" ? pythonChallenges : sqlChallenges;
  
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
  const allChallenges = [...pythonChallenges, ...sqlChallenges];
  const freeCount = allChallenges.filter(c => !c.isPremium).length;
  const premiumCount = allChallenges.filter(c => c.isPremium).length;
  
  return {
    availableCount: isPremium ? freeCount + premiumCount : freeCount,
    totalCount: freeCount + premiumCount,
    freeCount,
    premiumCount
  };
};
