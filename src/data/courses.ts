// Course type definitions
export interface Lesson {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  explanation: string;
  exampleCode?: string;
  practiceQuestion: string;
  initialCode: string;
  expectedOutput?: string;
  completed: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  totalLessons: number;
  completedLessons: number;
  progress: number;
  lessons: Lesson[];
}

export interface CourseCollection {
  python: Course;
  typescript: Course;
  c: Course;
  cpp: Course;
  dsa: Course;
  systemDesign: Course;
}

// Sample courses data
export const courses: CourseCollection = {
  python: {
    id: "python",
    title: "Python Programming",
    description: "Master Python from fundamentals to advanced applications",
    totalLessons: 20,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "Python Fundamentals",
        shortDescription: "Variables, data types, and basic operations",
        description: "Learn the core building blocks of Python programming",
        level: "beginner",
        explanation: `
          <p>Master the fundamentals of Python programming language.</p>
          <h4>Core Concepts:</h4>
          <ul>
            <li>Variables and data types</li>
            <li>Basic operations and expressions</li>
            <li>String manipulation</li>
            <li>Input/Output operations</li>
          </ul>
        `,
        exampleCode: `# Variables and data types\nname = "Alice"\nage = 25\nheight = 5.6\nis_student = True\n\nprint(f"Hello, {name}! You are {age} years old.")`,
        practiceQuestion: "Create variables for your personal information and display them in a formatted string.",
        initialCode: `# Create variables for name, age, and favorite language\n# Then display them in a formatted message\n`,
        expectedOutput: "Hello, John! You are 25 years old and love Python.",
        completed: false
      },
      {
        id: 2,
        title: "Control Flow Mastery",
        shortDescription: "Conditional statements and loops",
        description: "Master decision-making and repetition in Python",
        level: "beginner",
        explanation: `
          <p>Control flow allows your programs to make decisions and repeat actions.</p>
          <h4>Key Topics:</h4>
          <ul>
            <li>If-elif-else statements</li>
            <li>For and while loops</li>
            <li>Loop control (break, continue)</li>
            <li>Nested structures</li>
          </ul>
        `,
        exampleCode: `# Control flow example\nnumbers = [1, 2, 3, 4, 5]\n\nfor num in numbers:\n    if num % 2 == 0:\n        print(f"{num} is even")\n    else:\n        print(f"{num} is odd")`,
        practiceQuestion: "Write a program that finds all prime numbers between 1 and 20.",
        initialCode: `# Write code to find prime numbers between 1 and 20\n# Use nested loops and conditional statements\n`,
        expectedOutput: "Prime numbers: 2, 3, 5, 7, 11, 13, 17, 19",
        completed: false
      }
    ]
  },
  
  typescript: {
    id: "typescript",
    title: "TypeScript Development",
    description: "Build type-safe applications with modern TypeScript",
    totalLessons: 15,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "TypeScript Basics",
        shortDescription: "Type annotations and interfaces",
        description: "Learn TypeScript's type system and how it enhances JavaScript",
        level: "beginner",
        explanation: `
          <p>TypeScript adds static typing to JavaScript for better development experience.</p>
          <h4>Core Features:</h4>
          <ul>
            <li>Type annotations</li>
            <li>Interfaces and types</li>
            <li>Function typing</li>
            <li>Generics basics</li>
          </ul>
        `,
        exampleCode: `interface User {\n  name: string;\n  age: number;\n  email: string;\n}\n\nfunction greetUser(user: User): string {\n  return \`Hello, \${user.name}!\`;\n}\n\nconst john: User = { name: "John", age: 30, email: "john@example.com" };`,
        practiceQuestion: "Create an interface for a Product with name, price, and category properties.",
        initialCode: `// Define a Product interface\n// Create a function that calculates total price with tax\n`,
        expectedOutput: "Product: Laptop, Total with tax: $1080.00",
        completed: false
      }
    ]
  },
  
  c: {
    id: "c",
    title: "C Programming",
    description: "Master low-level programming with C",
    totalLessons: 18,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "C Fundamentals",
        shortDescription: "Syntax, variables, and basic I/O",
        description: "Learn the fundamentals of C programming language",
        level: "beginner",
        explanation: `
          <p>C is a powerful, low-level programming language used for system programming.</p>
          <h4>Key Concepts:</h4>
          <ul>
            <li>Variables and data types</li>
            <li>Memory management</li>
            <li>Pointers and arrays</li>
            <li>Function definitions</li>
          </ul>
        `,
        exampleCode: `#include <stdio.h>\n\nint main() {\n    int age = 25;\n    char name[] = "Alice";\n    \n    printf("Hello, %s! You are %d years old.\\n", name, age);\n    \n    return 0;\n}`,
        practiceQuestion: "Write a C program that calculates the factorial of a number using recursion.",
        initialCode: `#include <stdio.h>\n\n// Write your factorial function here\n\nint main() {\n    // Test your function\n    return 0;\n}`,
        expectedOutput: "Factorial of 5 is: 120",
        completed: false
      }
    ]
  },
  
  cpp: {
    id: "cpp",
    title: "C++ Programming",
    description: "Object-oriented programming with C++",
    totalLessons: 20,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "C++ OOP Fundamentals",
        shortDescription: "Classes, objects, and encapsulation",
        description: "Learn object-oriented programming concepts in C++",
        level: "intermediate",
        explanation: `
          <p>C++ extends C with object-oriented programming capabilities.</p>
          <h4>OOP Concepts:</h4>
          <ul>
            <li>Classes and objects</li>
            <li>Encapsulation</li>
            <li>Inheritance</li>
            <li>Polymorphism</li>
          </ul>
        `,
        exampleCode: `#include <iostream>\n#include <string>\n\nclass Person {\nprivate:\n    std::string name;\n    int age;\n\npublic:\n    Person(std::string n, int a) : name(n), age(a) {}\n    \n    void introduce() {\n        std::cout << "Hi, I'm " << name << " and I'm " << age << " years old." << std::endl;\n    }\n};`,
        practiceQuestion: "Create a Rectangle class with width, height, and methods to calculate area and perimeter.",
        initialCode: `#include <iostream>\n\n// Define your Rectangle class here\n\nint main() {\n    // Test your class\n    return 0;\n}`,
        expectedOutput: "Rectangle area: 20, perimeter: 18",
        completed: false
      }
    ]
  },
  
  dsa: {
    id: "dsa",
    title: "Data Structures & Algorithms",
    description: "Master computer science fundamentals",
    totalLessons: 25,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "Array Algorithms",
        shortDescription: "Two-pointer technique and sliding window",
        description: "Master essential array manipulation techniques",
        level: "intermediate",
        explanation: `
          <p>Arrays are fundamental data structures. Learn efficient algorithms to solve array problems.</p>
          <h4>Techniques Covered:</h4>
          <ul>
            <li>Two-pointer technique</li>
            <li>Sliding window</li>
            <li>Binary search</li>
            <li>Sorting algorithms</li>
          </ul>
        `,
        exampleCode: `def two_sum(nums, target):\n    left, right = 0, len(nums) - 1\n    \n    while left < right:\n        current_sum = nums[left] + nums[right]\n        if current_sum == target:\n            return [left, right]\n        elif current_sum < target:\n            left += 1\n        else:\n            right -= 1\n    \n    return []`,
        practiceQuestion: "Implement the sliding window technique to find the maximum sum of k consecutive elements.",
        initialCode: `def max_sum_subarray(arr, k):\n    # Implement sliding window technique\n    # Return the maximum sum of k consecutive elements\n    pass`,
        expectedOutput: "Maximum sum of 3 consecutive elements: 12",
        completed: false
      }
    ]
  },
  
  systemDesign: {
    id: "systemDesign",
    title: "System Design",
    description: "Design scalable distributed systems",
    totalLessons: 12,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "System Design Fundamentals",
        shortDescription: "Scalability, reliability, and availability",
        description: "Learn the core principles of distributed system design",
        level: "advanced",
        explanation: `
          <p>System design involves creating architectures for large-scale distributed systems.</p>
          <h4>Core Concepts:</h4>
          <ul>
            <li>Scalability (horizontal vs vertical)</li>
            <li>Reliability and fault tolerance</li>
            <li>Consistency models</li>
            <li>Load balancing strategies</li>
          </ul>
        `,
        exampleCode: `# Example: Load Balancer Configuration\nclass LoadBalancer:\n    def __init__(self):\n        self.servers = []\n        self.current = 0\n    \n    def add_server(self, server):\n        self.servers.append(server)\n    \n    def get_server(self):\n        # Round-robin selection\n        server = self.servers[self.current]\n        self.current = (self.current + 1) % len(self.servers)\n        return server`,
        practiceQuestion: "Design a simple caching strategy with TTL (Time To Live) functionality.",
        initialCode: `import time\n\nclass TTLCache:\n    def __init__(self, ttl_seconds=300):\n        # Implement TTL cache with expiration\n        pass\n    \n    def get(self, key):\n        # Return value if not expired, None otherwise\n        pass\n    \n    def set(self, key, value):\n        # Store value with timestamp\n        pass`,
        expectedOutput: "Cache hit: value123, Cache miss after TTL: None",
        completed: false
      }
    ]
  }
};
