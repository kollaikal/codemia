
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

// Generate 50 free challenges (20 easy, 15 medium, 15 hard)
// and 450 premium challenges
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
      // ... 15 more easy Python challenges would be added here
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
      // ... 12 more medium Python challenges would be added here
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
      // ... 12 more hard Python challenges would be added here
    ]
  },
  sql: {
    easy: [
      {
        id: "sql-easy-001",
        title: "Select All Employees",
        description: "Write a SQL query to select all employees from the 'employees' table in the 'employees' database.",
        initialCode: "-- Write a query to select all columns from the employees table\n\n",
        testCases: [
          { input: "", expectedOutput: "Id | Name | Email" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-002",
        title: "Filter by Department",
        description: "Write a SQL query to select all employees from the Engineering department using the 'employees' and 'departments' tables.",
        initialCode: "-- Write a query to select employees in the Engineering department\n\n",
        testCases: [
          { input: "", expectedOutput: "Engineering" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-003",
        title: "Count Products by Category",
        description: "Write a SQL query to count the number of products in each category using the 'products' and 'categories' tables in the 'ecommerce' database.",
        initialCode: "-- Write a query to count products in each category\n\n",
        testCases: [
          { input: "", expectedOutput: "Category | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-004",
        title: "Find High-Value Orders",
        description: "Write a SQL query to find all orders with a total value greater than $500 from the 'orders' table in the 'ecommerce' database.",
        initialCode: "-- Write a query to find orders with total > $500\n\n",
        testCases: [
          { input: "", expectedOutput: "500" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-005",
        title: "List All Classes",
        description: "Write a SQL query to list all classes along with their assigned teachers from the 'school' database.",
        initialCode: "-- Write a query to list all classes with teacher names\n\n",
        testCases: [
          { input: "", expectedOutput: "Class | Teacher" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-006",
        title: "Find Account Balances",
        description: "Write a SQL query to find all account balances for a specific customer in the 'banking' database.",
        initialCode: "-- Write a query to find account balances for customer with ID 1\n\n",
        testCases: [
          { input: "", expectedOutput: "Balance" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-007",
        title: "List Recent Appointments",
        description: "Write a SQL query to list all appointments from the last month in the 'healthcare' database.",
        initialCode: "-- Write a query to list recent appointments\n\n",
        testCases: [
          { input: "", expectedOutput: "Appointment" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-008",
        title: "Count Students per Class",
        description: "Write a SQL query to count how many students are enrolled in each class in the 'school' database.",
        initialCode: "-- Write a query to count students in each class\n\n",
        testCases: [
          { input: "", expectedOutput: "Class | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-009",
        title: "Find Available Products",
        description: "Write a SQL query to find all products that are in stock (stock > 0) from the 'ecommerce' database.",
        initialCode: "-- Write a query to find products with stock > 0\n\n",
        testCases: [
          { input: "", expectedOutput: "Stock" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-010",
        title: "Find Customer Transactions",
        description: "Write a SQL query to list all transactions for a specific customer account in the 'banking' database.",
        initialCode: "-- Write a query to find transactions for account_id = 1\n\n",
        testCases: [
          { input: "", expectedOutput: "Transaction" }
        ],
        isPremium: false
      },
      // Additional easy SQL challenges to total 20
      {
        id: "sql-easy-011",
        title: "Doctor Specializations",
        description: "Write a SQL query to list all doctors with their specializations in the 'healthcare' database.",
        initialCode: "-- Write a query to list doctors and their specializations\n\n",
        testCases: [
          { input: "", expectedOutput: "Doctor | Specialization" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-012",
        title: "Count Orders by Status",
        description: "Write a SQL query to count the number of orders in each status category in the 'ecommerce' database.",
        initialCode: "-- Write a query to count orders by status\n\n",
        testCases: [
          { input: "", expectedOutput: "Status | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-013",
        title: "List New Customers",
        description: "Write a SQL query to find customers who joined in the last 3 months in the 'ecommerce' database.",
        initialCode: "-- Write a query to find new customers\n\n",
        testCases: [
          { input: "", expectedOutput: "Customer" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-014",
        title: "Find Teacher Contact Info",
        description: "Write a SQL query to find contact information for all teachers in the 'school' database.",
        initialCode: "-- Write a query to find teacher contact information\n\n",
        testCases: [
          { input: "", expectedOutput: "Email" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-015",
        title: "List Savings Accounts",
        description: "Write a SQL query to list all savings accounts in the 'banking' database.",
        initialCode: "-- Write a query to find all savings accounts\n\n",
        testCases: [
          { input: "", expectedOutput: "savings" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-016",
        title: "Patient Appointments",
        description: "Write a SQL query to find all appointments for a specific patient in the 'healthcare' database.",
        initialCode: "-- Write a query to find appointments for patient_id = 1\n\n",
        testCases: [
          { input: "", expectedOutput: "Appointment" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-017",
        title: "List Products by Price",
        description: "Write a SQL query to list all products ordered by price (highest first) in the 'ecommerce' database.",
        initialCode: "-- Write a query to list products by price descending\n\n",
        testCases: [
          { input: "", expectedOutput: "Price" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-018",
        title: "Find Employee by ID",
        description: "Write a SQL query to find an employee by their ID in the 'employees' database.",
        initialCode: "-- Write a query to find employee with ID = 3\n\n",
        testCases: [
          { input: "", expectedOutput: "Bob Jones" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-019",
        title: "List Students by Class",
        description: "Write a SQL query to list all students in a specific class in the 'school' database.",
        initialCode: "-- Write a query to find students in class_id = 1\n\n",
        testCases: [
          { input: "", expectedOutput: "Student" }
        ],
        isPremium: false
      },
      {
        id: "sql-easy-020",
        title: "Find Departments by Location",
        description: "Write a SQL query to find all departments on a specific floor in the 'employees' database.",
        initialCode: "-- Write a query to find departments on Floor 1\n\n",
        testCases: [
          { input: "", expectedOutput: "Floor 1" }
        ],
        isPremium: false
      }
    ],
    medium: [
      {
        id: "sql-medium-001",
        title: "Employees with High Salaries",
        description: "Write a SQL query to find employees with salaries above the company average in the 'employees' database.",
        initialCode: "-- Write a query to find employees with above-average salaries\n\n",
        testCases: [
          { input: "", expectedOutput: "Salary" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-002",
        title: "Top Selling Products",
        description: "Write a SQL query to find the top 5 products with the highest number of orders in the 'ecommerce' database.",
        initialCode: "-- Write a query to find top selling products\n\n",
        testCases: [
          { input: "", expectedOutput: "Product | Sales" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-003",
        title: "Patients with Multiple Appointments",
        description: "Write a SQL query to find patients who have had more than 3 appointments in the 'healthcare' database.",
        initialCode: "-- Write a query to find patients with multiple appointments\n\n",
        testCases: [
          { input: "", expectedOutput: "Patient | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-004",
        title: "Students Without Classes",
        description: "Write a SQL query to find students who are not enrolled in any class in the 'school' database.",
        initialCode: "-- Write a query to find students without classes\n\n",
        testCases: [
          { input: "", expectedOutput: "Student" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-005",
        title: "Large Deposits",
        description: "Write a SQL query to find all deposit transactions over $1000 in the 'banking' database.",
        initialCode: "-- Write a query to find large deposit transactions\n\n",
        testCases: [
          { input: "", expectedOutput: "Amount" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-006",
        title: "Department Size Analysis",
        description: "Write a SQL query to compare department sizes and find departments with more than 5 employees in the 'employees' database.",
        initialCode: "-- Write a query to analyze department sizes\n\n",
        testCases: [
          { input: "", expectedOutput: "Department | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-007",
        title: "Product Category Performance",
        description: "Write a SQL query to analyze sales performance by product category in the 'ecommerce' database.",
        initialCode: "-- Write a query to analyze category performance\n\n",
        testCases: [
          { input: "", expectedOutput: "Category | Sales" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-008",
        title: "Doctor Workload",
        description: "Write a SQL query to analyze doctors' workloads by counting their appointments in the 'healthcare' database.",
        initialCode: "-- Write a query to analyze doctor workloads\n\n",
        testCases: [
          { input: "", expectedOutput: "Doctor | Appointments" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-009",
        title: "Class Size Distribution",
        description: "Write a SQL query to analyze the distribution of class sizes in the 'school' database.",
        initialCode: "-- Write a query to analyze class sizes\n\n",
        testCases: [
          { input: "", expectedOutput: "Class | Students" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-010",
        title: "Account Balance Summary",
        description: "Write a SQL query to create a summary of customer account balances in the 'banking' database.",
        initialCode: "-- Write a query to summarize account balances\n\n",
        testCases: [
          { input: "", expectedOutput: "Customer | Total Balance" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-011",
        title: "Employee Department History",
        description: "Write a SQL query to analyze employee department transfers in the 'employees' database.",
        initialCode: "-- Write a query to analyze department transfers\n\n",
        testCases: [
          { input: "", expectedOutput: "Employee | Departments" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-012",
        title: "Customer Order Frequency",
        description: "Write a SQL query to analyze how frequently customers place orders in the 'ecommerce' database.",
        initialCode: "-- Write a query to analyze customer order frequency\n\n",
        testCases: [
          { input: "", expectedOutput: "Customer | Orders" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-013",
        title: "Prescription Analysis",
        description: "Write a SQL query to analyze medication prescription patterns in the 'healthcare' database.",
        initialCode: "-- Write a query to analyze prescription patterns\n\n",
        testCases: [
          { input: "", expectedOutput: "Medication | Count" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-014",
        title: "Teacher Subject Distribution",
        description: "Write a SQL query to analyze the distribution of teacher subjects in the 'school' database.",
        initialCode: "-- Write a query to analyze teacher subjects\n\n",
        testCases: [
          { input: "", expectedOutput: "Subject | Teachers" }
        ],
        isPremium: false
      },
      {
        id: "sql-medium-015",
        title: "Transaction Patterns",
        description: "Write a SQL query to analyze transaction patterns by time of day in the 'banking' database.",
        initialCode: "-- Write a query to analyze transaction times\n\n",
        testCases: [
          { input: "", expectedOutput: "Hour | Transactions" }
        ],
        isPremium: false
      }
    ],
    hard: [
      {
        id: "sql-hard-001",
        title: "Advanced Department Analysis",
        description: "Write a SQL query using window functions to rank departments by average salary in the 'employees' database.",
        initialCode: "-- Write a query using window functions to rank departments\n\n",
        testCases: [
          { input: "", expectedOutput: "Department | Rank" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-002",
        title: "Customer Segmentation",
        description: "Write a SQL query to segment customers based on order value and frequency in the 'ecommerce' database.",
        initialCode: "-- Write a query to segment customers\n\n",
        testCases: [
          { input: "", expectedOutput: "Segment | Customers" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-003",
        title: "Doctor Efficiency Analysis",
        description: "Write a SQL query to analyze doctor efficiency based on appointment duration and outcomes in the 'healthcare' database.",
        initialCode: "-- Write a query to analyze doctor efficiency\n\n",
        testCases: [
          { input: "", expectedOutput: "Doctor | Efficiency" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-004",
        title: "Student Performance Trends",
        description: "Write a SQL query to analyze student performance trends over time in the 'school' database.",
        initialCode: "-- Write a query to analyze student performance\n\n",
        testCases: [
          { input: "", expectedOutput: "Student | Trend" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-005",
        title: "Financial Risk Assessment",
        description: "Write a SQL query to identify accounts at risk based on transaction patterns in the 'banking' database.",
        initialCode: "-- Write a query to identify at-risk accounts\n\n",
        testCases: [
          { input: "", expectedOutput: "Account | Risk Score" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-006",
        title: "Hierarchical Department Structure",
        description: "Write a SQL query using recursive CTEs to display the hierarchical structure of departments in the 'employees' database.",
        initialCode: "-- Write a query using recursive CTEs\n\n",
        testCases: [
          { input: "", expectedOutput: "Department | Level" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-007",
        title: "Product Recommendation Engine",
        description: "Write a SQL query to create a product recommendation engine based on purchase patterns in the 'ecommerce' database.",
        initialCode: "-- Write a query for product recommendations\n\n",
        testCases: [
          { input: "", expectedOutput: "Product | Recommended" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-008",
        title: "Patient Risk Stratification",
        description: "Write a SQL query to stratify patients by risk level based on medical history in the 'healthcare' database.",
        initialCode: "-- Write a query for patient risk stratification\n\n",
        testCases: [
          { input: "", expectedOutput: "Patient | Risk" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-009",
        title: "Academic Path Analysis",
        description: "Write a SQL query to analyze student academic paths and course sequences in the 'school' database.",
        initialCode: "-- Write a query for academic path analysis\n\n",
        testCases: [
          { input: "", expectedOutput: "Path | Students" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-010",
        title: "Fraud Detection",
        description: "Write a SQL query to implement a fraud detection algorithm for banking transactions in the 'banking' database.",
        initialCode: "-- Write a query for fraud detection\n\n",
        testCases: [
          { input: "", expectedOutput: "Transaction | Fraud Score" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-011",
        title: "Employee Performance Metrics",
        description: "Write a SQL query to create comprehensive employee performance metrics in the 'employees' database.",
        initialCode: "-- Write a query for employee performance metrics\n\n",
        testCases: [
          { input: "", expectedOutput: "Employee | Performance" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-012",
        title: "Market Basket Analysis",
        description: "Write a SQL query to implement market basket analysis for product associations in the 'ecommerce' database.",
        initialCode: "-- Write a query for market basket analysis\n\n",
        testCases: [
          { input: "", expectedOutput: "Product A | Product B | Frequency" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-013",
        title: "Treatment Efficacy Analysis",
        description: "Write a SQL query to analyze the efficacy of different treatments for conditions in the 'healthcare' database.",
        initialCode: "-- Write a query for treatment efficacy analysis\n\n",
        testCases: [
          { input: "", expectedOutput: "Treatment | Efficacy" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-014",
        title: "Educational Outcome Prediction",
        description: "Write a SQL query to predict educational outcomes based on student attributes in the 'school' database.",
        initialCode: "-- Write a query for outcome prediction\n\n",
        testCases: [
          { input: "", expectedOutput: "Student | Predicted Outcome" }
        ],
        isPremium: false
      },
      {
        id: "sql-hard-015",
        title: "Lifetime Value Calculation",
        description: "Write a SQL query to calculate customer lifetime value in the 'banking' database.",
        initialCode: "-- Write a query for lifetime value calculation\n\n",
        testCases: [
          { input: "", expectedOutput: "Customer | LTV" }
        ],
        isPremium: false
      }
    ]
  }
};

// Premium challenges would be defined here, with isPremium: true
// This is just a sampling - in a real implementation, there would be 450 premium challenges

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
