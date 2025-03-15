
export interface TestCase {
  input: string;
  expectedOutput: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  testCases: TestCase[];
  isPremium: boolean;
}

export interface ChallengeCollection {
  [key: string]: {
    easy: Challenge[];
    medium: Challenge[];
    hard: Challenge[];
  };
}

// Generate 100 free challenges (40 easy, 30 medium, 30 hard)
// and 400 premium challenges
export const challenges: ChallengeCollection = {
  python: {
    easy: [
      {
        id: "py-easy-001",
        title: "Print Hello World",
        description: "Write a Python function that prints 'Hello, World!'",
        initialCode: "def hello_world():\n    # Your code here\n    pass\n\n# Call your function\nhello_world()",
        testCases: [
          { input: "", expectedOutput: "Hello, World!" }
        ],
        isPremium: false
      },
      {
        id: "py-easy-002",
        title: "Sum of Two Numbers",
        description: "Write a Python function that takes two numbers and returns their sum.",
        initialCode: "def sum_two_numbers(a, b):\n    # Your code here\n    pass\n\n# Test cases\nprint(sum_two_numbers(5, 3))\nprint(sum_two_numbers(-1, 1))",
        testCases: [
          { input: "5, 3", expectedOutput: "8" },
          { input: "-1, 1", expectedOutput: "0" }
        ],
        isPremium: false
      },
      {
        id: "py-easy-003",
        title: "Calculate Area of Rectangle",
        description: "Write a Python function that calculates the area of a rectangle.",
        initialCode: "def calculate_area(length, width):\n    # Your code here\n    pass\n\n# Test cases\nprint(calculate_area(5, 3))\nprint(calculate_area(10, 2))",
        testCases: [
          { input: "5, 3", expectedOutput: "15" },
          { input: "10, 2", expectedOutput: "20" }
        ],
        isPremium: false
      },
      {
        id: "py-easy-004",
        title: "Even or Odd",
        description: "Write a Python function that determines if a number is even or odd.",
        initialCode: "def even_or_odd(number):\n    # Your code here\n    pass\n\n# Test cases\nprint(even_or_odd(5))\nprint(even_or_odd(8))",
        testCases: [
          { input: "5", expectedOutput: "odd" },
          { input: "8", expectedOutput: "even" }
        ],
        isPremium: false
      },
      {
        id: "py-easy-005",
        title: "Reverse a String",
        description: "Write a Python function that reverses a given string.",
        initialCode: "def reverse_string(text):\n    # Your code here\n    pass\n\n# Test cases\nprint(reverse_string('hello'))\nprint(reverse_string('python'))",
        testCases: [
          { input: "hello", expectedOutput: "olleh" },
          { input: "python", expectedOutput: "nohtyp" }
        ],
        isPremium: false
      },
      // ... 35 more easy Python challenges would be added here
    ],
    medium: [
      {
        id: "py-medium-001",
        title: "Fibonacci Sequence",
        description: "Write a Python function that returns the nth number in the Fibonacci sequence.",
        initialCode: "def fibonacci(n):\n    # Your code here\n    pass\n\n# Test cases\nprint(fibonacci(1))\nprint(fibonacci(5))\nprint(fibonacci(10))",
        testCases: [
          { input: "1", expectedOutput: "1" },
          { input: "5", expectedOutput: "5" },
          { input: "10", expectedOutput: "55" }
        ],
        isPremium: false
      },
      {
        id: "py-medium-002",
        title: "Prime Number Checker",
        description: "Write a Python function that checks if a number is prime.",
        initialCode: "def is_prime(number):\n    # Your code here\n    pass\n\n# Test cases\nprint(is_prime(7))\nprint(is_prime(10))",
        testCases: [
          { input: "7", expectedOutput: "True" },
          { input: "10", expectedOutput: "False" }
        ],
        isPremium: false
      },
      {
        id: "py-medium-003",
        title: "Anagram Checker",
        description: "Write a Python function that checks if two strings are anagrams of each other.",
        initialCode: "def are_anagrams(str1, str2):\n    # Your code here\n    pass\n\n# Test cases\nprint(are_anagrams('listen', 'silent'))\nprint(are_anagrams('hello', 'world'))",
        testCases: [
          { input: "listen, silent", expectedOutput: "True" },
          { input: "hello, world", expectedOutput: "False" }
        ],
        isPremium: false
      },
      // ... 27 more medium Python challenges would be added here
    ],
    hard: [
      {
        id: "py-hard-001",
        title: "Balanced Parentheses",
        description: "Write a Python function that determines if a string of parentheses is balanced.",
        initialCode: "def is_balanced(parentheses):\n    # Your code here\n    pass\n\n# Test cases\nprint(is_balanced('(())()'))  # Should return True\nprint(is_balanced('())'))    # Should return False",
        testCases: [
          { input: "(())()", expectedOutput: "True" },
          { input: "())", expectedOutput: "False" }
        ],
        isPremium: false
      },
      {
        id: "py-hard-002",
        title: "Longest Palindromic Substring",
        description: "Write a Python function that finds the longest palindromic substring in a given string.",
        initialCode: "def longest_palindrome(s):\n    # Your code here\n    pass\n\n# Test cases\nprint(longest_palindrome('babad'))\nprint(longest_palindrome('cbbd'))",
        testCases: [
          { input: "babad", expectedOutput: "bab" },
          { input: "cbbd", expectedOutput: "bb" }
        ],
        isPremium: false
      },
      {
        id: "py-hard-003",
        title: "Word Break Problem",
        description: "Given a string and a dictionary of words, determine if the string can be segmented into a space-separated sequence of dictionary words.",
        initialCode: "def word_break(s, word_dict):\n    # Your code here\n    pass\n\n# Test cases\nprint(word_break('leetcode', ['leet', 'code']))\nprint(word_break('applepenapple', ['apple', 'pen']))",
        testCases: [
          { input: "leetcode, ['leet', 'code']", expectedOutput: "True" },
          { input: "applepenapple, ['apple', 'pen']", expectedOutput: "True" }
        ],
        isPremium: false
      },
      // ... 27 more hard Python challenges would be added here
    ]
  },
  sql: {
    easy: [
      {
        id: "sql-easy-001",
        title: "Select All Employees",
        description: "Write a SQL query to select all employees from the 'employees' table.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "All employees selected" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-002",
        title: "Filter by Department",
        description: "Write a SQL query to select all employees from the 'Engineering' department.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Engineering employees selected" }
        ],
        isPremium: false
      },
      // ... 38 more easy SQL challenges would be added here
    ],
    medium: [
      {
        id: "sql-medium-001",
        title: "Filter Employees by Salary",
        description: "Write a SQL query to select employees with a salary greater than $50,000.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Filtered employees by salary" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-002",
        title: "Employees by Department Count",
        description: "Write a SQL query to count the number of employees in each department.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Employee counts by department" }
        ],
        isPremium: false
      },
      // ... 28 more medium SQL challenges would be added here
    ],
    hard: [
      {
        id: "sql-hard-001",
        title: "Join Tables and Group Results",
        description: "Write a SQL query to join the employees and departments tables, then group results by department and count employees in each.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Grouped results by department" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-002",
        title: "Complex Subquery",
        description: "Write a SQL query using subqueries to find departments where the average salary is higher than the company average.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Departments with above average salaries" }
        ],
        isPremium: false
      },
      // ... 28 more hard SQL challenges would be added here
    ]
  }
};

// Premium challenges would be defined here, with isPremium: true
// This is just a sampling - in a real implementation, there would be 400 premium challenges

// Function to get a random challenge based on parameters
export const getRandomChallenge = (
  language: "python" | "sql", 
  difficulty: "easy" | "medium" | "hard",
  isPremiumUser: boolean
): Challenge => {
  const availableChallenges = challenges[language][difficulty].filter(
    challenge => isPremiumUser || !challenge.isPremium
  );
  
  const randomIndex = Math.floor(Math.random() * availableChallenges.length);
  return availableChallenges[randomIndex];
};

// Function to get challenge counts
export const getChallengeStats = (isPremiumUser: boolean) => {
  let freeCount = 0;
  let premiumCount = 0;
  
  Object.keys(challenges).forEach(language => {
    Object.keys(challenges[language]).forEach(difficulty => {
      challenges[language][difficulty as "easy" | "medium" | "hard"].forEach(challenge => {
        if (challenge.isPremium) {
          premiumCount++;
        } else {
          freeCount++;
        }
      });
    });
  });
  
  return {
    availableCount: isPremiumUser ? freeCount + premiumCount : freeCount,
    totalCount: freeCount + premiumCount,
    freeCount,
    premiumCount
  };
};
