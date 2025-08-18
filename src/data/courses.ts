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
    title: "SQL Database Management",
    description: "Master SQL for database management and data analysis",
    totalLessons: 25,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "Introduction to SQL",
        shortDescription: "Getting started with SQL databases",
        description: "Learn the basics of SQL and relational databases",
        level: "beginner",
        explanation: `
          <p>SQL (Structured Query Language) is a standard language for managing relational databases.</p>
          <p>It's used for tasks like:</p>
          <ul>
            <li>Creating, reading, updating, and deleting database records</li>
            <li>Creating and modifying database structures</li>
            <li>Managing database access and permissions</li>
          </ul>
          <p>SQL is used by many database systems including MySQL, PostgreSQL, SQLite, Oracle, and Microsoft SQL Server.</p>
        `,
        exampleCode: `-- This is a simple SQL query\nSELECT * FROM employees;`,
        practiceQuestion: "Write a SQL query to select all columns from the employees table.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 2,
        title: "SELECT Statements",
        shortDescription: "Retrieving data from databases",
        description: "Learn how to retrieve data from databases using SELECT statements",
        level: "beginner",
        explanation: `
          <p>The SELECT statement is used to retrieve data from a database.</p>
          <h4>Basic Syntax:</h4>
          <pre>
SELECT column1, column2, ... 
FROM table_name;
          </pre>
          <p>You can select all columns using the asterisk (*):</p>
          <pre>
SELECT * FROM table_name;
          </pre>
          <p>You can also add conditions using the WHERE clause:</p>
          <pre>
SELECT column1, column2, ... 
FROM table_name
WHERE condition;
          </pre>
        `,
        exampleCode: `-- Select specific columns\nSELECT name, salary FROM employees;\n\n-- Select all columns\nSELECT * FROM employees;\n\n-- Select with a condition\nSELECT name, salary FROM employees\nWHERE salary > 50000;\n\n-- Order the results\nSELECT name, salary FROM employees\nORDER BY salary DESC;\n\n-- Limit the number of results\nSELECT name, salary FROM employees\nLIMIT 5;`,
        practiceQuestion: "Write a SQL query to select the name and department columns from the employees table where the salary is greater than 60000, ordered by name in ascending order.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 3,
        title: "WHERE Clause and Filtering",
        shortDescription: "Filtering data with WHERE conditions",
        description: "Learn how to filter data using the WHERE clause and various operators",
        level: "beginner",
        explanation: `
          <p>The WHERE clause is used to filter records based on specific conditions.</p>
          <h4>Common Operators:</h4>
          <ul>
            <li>= (Equal)</li>
            <li>> (Greater than)</li>
            <li>< (Less than)</li>
            <li>>= (Greater than or equal)</li>
            <li><= (Less than or equal)</li>
            <li><> or != (Not equal)</li>
            <li>BETWEEN (Between a range)</li>
            <li>LIKE (Pattern matching)</li>
            <li>IN (List of values)</li>
          </ul>
          <p>Conditions can be combined using logical operators:</p>
          <ul>
            <li>AND (All conditions must be true)</li>
            <li>OR (At least one condition must be true)</li>
            <li>NOT (Negates a condition)</li>
          </ul>
        `,
        exampleCode: `-- Simple WHERE clause\nSELECT * FROM employees\nWHERE department = 'Engineering';\n\n-- Multiple conditions with AND\nSELECT * FROM employees\nWHERE department = 'Engineering' AND salary > 70000;\n\n-- Multiple conditions with OR\nSELECT * FROM employees\nWHERE department = 'Engineering' OR department = 'Marketing';\n\n-- Using BETWEEN for a range\nSELECT * FROM employees\nWHERE salary BETWEEN 50000 AND 70000;\n\n-- Using LIKE for pattern matching\nSELECT * FROM employees\nWHERE name LIKE 'J%';  -- Names starting with J\n\n-- Using IN for a list of values\nSELECT * FROM employees\nWHERE department IN ('Engineering', 'Marketing', 'HR');`,
        practiceQuestion: "Write a SQL query to select all columns from the employees table where the department is 'Marketing' or the salary is greater than 65000.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 4,
        title: "Aggregation Functions",
        shortDescription: "Calculating aggregate values",
        description: "Learn how to use SQL aggregation functions like COUNT, SUM, AVG, MIN, and MAX",
        level: "beginner",
        explanation: `
          <p>SQL aggregation functions perform calculations on a set of values and return a single value.</p>
          <h4>Common Aggregation Functions:</h4>
          <ul>
            <li>COUNT(): Counts the number of rows</li>
            <li>SUM(): Calculates the sum of values</li>
            <li>AVG(): Calculates the average of values</li>
            <li>MIN(): Returns the minimum value</li>
            <li>MAX(): Returns the maximum value</li>
          </ul>
          <p>These functions are often used with the GROUP BY clause to group results by one or more columns.</p>
        `,
        exampleCode: `-- COUNT function\nSELECT COUNT(*) FROM employees;\n\n-- COUNT with a condition\nSELECT COUNT(*) FROM employees\nWHERE department = 'Engineering';\n\n-- SUM function\nSELECT SUM(salary) FROM employees;\n\n-- AVG function\nSELECT AVG(salary) FROM employees;\n\n-- MIN and MAX functions\nSELECT MIN(salary), MAX(salary) FROM employees;\n\n-- Multiple aggregations\nSELECT \n    COUNT(*) as employee_count,\n    SUM(salary) as total_salary,\n    AVG(salary) as average_salary,\n    MIN(salary) as minimum_salary,\n    MAX(salary) as maximum_salary\nFROM employees;`,
        practiceQuestion: "Write a SQL query to calculate the count of employees, the sum of all salaries, and the average salary from the employees table.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 5,
        title: "GROUP BY Clause",
        shortDescription: "Grouping data for analysis",
        description: "Learn how to group data and perform aggregations on groups",
        level: "beginner",
        explanation: `
          <p>The GROUP BY clause groups rows that have the same values in specified columns into summary rows.</p>
          <p>It's typically used with aggregation functions to perform calculations on each group.</p>
          <h4>Basic Syntax:</h4>
          <pre>
SELECT column1, column2, ..., aggregate_function(column)
FROM table_name
GROUP BY column1, column2, ...;
          </pre>
        `,
        exampleCode: `-- Simple GROUP BY\nSELECT department, COUNT(*) as employee_count\nFROM employees\nGROUP BY department;\n\n-- GROUP BY with multiple aggregations\nSELECT \n    department,\n    COUNT(*) as employee_count,\n    SUM(salary) as total_salary,\n    AVG(salary) as average_salary\nFROM employees\nGROUP BY department;\n\n-- GROUP BY with a HAVING clause\nSELECT \n    department,\n    COUNT(*) as employee_count\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 3;\n\n-- GROUP BY with ORDER BY\nSELECT \n    department,\n    AVG(salary) as average_salary\nFROM employees\nGROUP BY department\nORDER BY average_salary DESC;`,
        practiceQuestion: "Write a SQL query to find the average salary for each department in the employees table, and order the results by average salary in descending order.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 6,
        title: "JOIN Operations",
        shortDescription: "Combining data from multiple tables",
        description: "Learn how to use different types of JOINs to combine data from related tables",
        level: "intermediate",
        explanation: `
          <p>JOIN operations combine rows from two or more tables based on a related column between them.</p>
          <h4>Types of JOINs:</h4>
          <ul>
            <li><strong>INNER JOIN</strong>: Returns records that have matching values in both tables</li>
            <li><strong>LEFT JOIN</strong>: Returns all records from the left table, and the matched records from the right table</li>
            <li><strong>RIGHT JOIN</strong>: Returns all records from the right table, and the matched records from the left table</li>
            <li><strong>FULL JOIN</strong>: Returns all records when there is a match in either left or right table</li>
          </ul>
          <h4>Basic Syntax:</h4>
          <pre>
SELECT columns
FROM table1
JOIN table2 ON table1.column = table2.column;
          </pre>
        `,
        exampleCode: `-- Sample tables:\n-- employees (id, name, department_id, salary)\n-- departments (id, name, location)\n\n-- INNER JOIN\nSELECT e.name as employee_name, d.name as department_name\nFROM employees e\nINNER JOIN departments d ON e.department_id = d.id;\n\n-- LEFT JOIN\nSELECT e.name as employee_name, d.name as department_name\nFROM employees e\nLEFT JOIN departments d ON e.department_id = d.id;\n\n-- RIGHT JOIN\nSELECT e.name as employee_name, d.name as department_name\nFROM employees e\nRIGHT JOIN departments d ON e.department_id = d.id;\n\n-- Multiple JOINs\nSELECT e.name, d.name as department, p.name as project\nFROM employees e\nJOIN departments d ON e.department_id = d.id\nJOIN project_assignments pa ON e.id = pa.employee_id\nJOIN projects p ON pa.project_id = p.id;`,
        practiceQuestion: "Write a SQL query to select the employee name, department name, and department location by joining the employees and departments tables. Use an INNER JOIN to match employees with their departments.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 7,
        title: "Subqueries",
        shortDescription: "Using queries within queries",
        description: "Learn how to use subqueries to perform complex operations",
        level: "intermediate",
        explanation: `
          <p>A subquery is a SQL query nested inside another query. Subqueries can be used in the SELECT, FROM, or WHERE clauses.</p>
          <h4>Types of Subqueries:</h4>
          <ul>
            <li><strong>Scalar Subquery</strong>: Returns a single value</li>
            <li><strong>Row Subquery</strong>: Returns a single row</li>
            <li><strong>Table Subquery</strong>: Returns a table of results</li>
            <li><strong>Correlated Subquery</strong>: References columns from the outer query</li>
          </ul>
        `,
        exampleCode: `-- Scalar subquery in SELECT\nSELECT \n    name,\n    salary,\n    (SELECT AVG(salary) FROM employees) as avg_salary\nFROM employees;\n\n-- Subquery in WHERE clause\nSELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);\n\n-- Subquery with IN operator\nSELECT name\nFROM employees\nWHERE department_id IN (\n    SELECT id \n    FROM departments \n    WHERE location = 'New York'\n);\n\n-- Subquery in FROM clause\nSELECT dept_name, avg_salary\nFROM (\n    SELECT \n        d.name as dept_name,\n        AVG(e.salary) as avg_salary\n    FROM employees e\n    JOIN departments d ON e.department_id = d.id\n    GROUP BY d.name\n) as dept_stats\nWHERE avg_salary > 60000;`,
        practiceQuestion: "Write a SQL query to find all employees whose salary is greater than the average salary of their department. Use a correlated subquery.",
        initialCode: `-- Write your query here\n`,
        expectedOutput: "Query executed successfully.",
        completed: false
      },
      {
        id: 8,
        title: "INSERT, UPDATE, and DELETE",
        shortDescription: "Modifying data in databases",
        description: "Learn how to insert new records, update existing ones, and delete records",
        level: "intermediate",
        explanation: `
          <p>SQL provides statements for modifying data in database tables:</p>
          <ul>
            <li><strong>INSERT</strong>: Adds new records</li>
            <li><strong>UPDATE</strong>: Modifies existing records</li>
            <li><strong>DELETE</strong>: Removes records</li>
          </ul>
          <h4>Basic Syntax:</h4>
          <pre>
-- INSERT
INSERT INTO table_name (column1, column2, ...)
VALUES (value1, value2, ...);

-- UPDATE
UPDATE table_name
SET column1 = value1, column2 = value2, ...
WHERE condition;

-- DELETE
DELETE FROM table_name
WHERE condition;
          </pre>
        `,
        exampleCode: `-- INSERT a single row\nINSERT INTO employees (name, department_id, salary)\nVALUES ('John Smith', 1, 60000);\n\n-- INSERT multiple rows\nINSERT INTO employees (name, department_id, salary)\nVALUES \n    ('Alice Johnson', 2, 65000),\n    ('Bob Williams', 1, 55000);\n\n-- UPDATE a single column\nUPDATE employees\nSET salary = 70000\nWHERE name = 'John Smith';\n\n-- UPDATE multiple columns\nUPDATE employees\nSET \n    salary = 75000,\n    department_id = 3\nWHERE id = 5;\n\n-- DELETE specific records\nDELETE FROM employees\nWHERE id = 7;\n\n-- DELETE with multiple conditions\nDELETE FROM employees\nWHERE department_id = 4 AND salary < 50000;`,
        practiceQuestion: "Write SQL queries to: 1) Insert a new employee named 'Sarah Parker' with a salary of 68000 in department_id 2, 2) Update all employees in department_id 3 to receive a 10% salary increase, and 3) Delete all employees with a salary less than 40000.",
        initialCode: `-- Write your INSERT query\n\n-- Write your UPDATE query\n\n-- Write your DELETE query\n`,
        expectedOutput: "Queries executed successfully.",
        completed: false
      },
      {
        id: 9,
        title: "Creating and Modifying Tables",
        shortDescription: "Defining database structure",
        description: "Learn how to create tables, modify their structure, and set constraints",
        level: "intermediate",
        explanation: `
          <p>SQL provides statements for creating and modifying database tables:</p>
          <ul>
            <li><strong>CREATE TABLE</strong>: Creates a new table</li>
            <li><strong>ALTER TABLE</strong>: Modifies an existing table</li>
            <li><strong>DROP TABLE</strong>: Deletes a table</li>
          </ul>
          <p>When creating or altering tables, you can define:</p>
          <ul>
            <li>Column names and data types</li>
            <li>Primary and foreign keys</li>
            <li>Constraints (NOT NULL, UNIQUE, CHECK)</li>
            <li>Default values</li>
          </ul>
        `,
        exampleCode: `-- CREATE TABLE with constraints\nCREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    email TEXT UNIQUE,\n    department_id INTEGER,\n    salary NUMERIC DEFAULT 50000,\n    hire_date DATE,\n    FOREIGN KEY (department_id) REFERENCES departments(id)\n);\n\n-- ALTER TABLE to add a column\nALTER TABLE employees\nADD COLUMN phone_number TEXT;\n\n-- ALTER TABLE to modify a column\nALTER TABLE employees\nALTER COLUMN salary SET DEFAULT 55000;\n\n-- ALTER TABLE to add a constraint\nALTER TABLE employees\nADD CONSTRAINT salary_check CHECK (salary >= 30000);\n\n-- DROP TABLE\nDROP TABLE IF EXISTS old_employees;`,
        practiceQuestion: "Write a SQL query to create a new table called 'projects' with columns for id (integer primary key), name (text, not null), description (text), budget (numeric), start_date (date), and department_id (integer, foreign key to departments).",
        initialCode: `-- Write your CREATE TABLE query\n`,
        expectedOutput: "Table created successfully.",
        completed: false
      },
      {
        id: 10,
        title: "SQL Indexing",
        shortDescription: "Optimizing query performance",
        description: "Learn how to create and use indexes to improve query performance",
        level: "advanced",
        explanation: `
          <p>Indexes are special lookup tables that the database search engine can use to speed up data retrieval.</p>
          <p>Advantages of indexes:</p>
          <ul>
            <li>Faster data retrieval</li>
            <li>Efficient sorting and grouping</li>
            <li>Improved query performance</li>
          </ul>
          <p>Disadvantages of indexes:</p>
          <ul>
            <li>Extra storage space required</li>
            <li>Slower INSERT, UPDATE, and DELETE operations</li>
            <li>Need to be maintained</li>
          </ul>
        `,
        exampleCode: `-- Create a simple index\nCREATE INDEX idx_employee_name\nON employees(name);\n\n-- Create a composite index (multiple columns)\nCREATE INDEX idx_dept_salary\nON employees(department_id, salary);\n\n-- Create a unique index\nCREATE UNIQUE INDEX idx_employee_email\nON employees(email);\n\n-- Drop an index\nDROP INDEX IF EXISTS idx_employee_name;\n\n-- Create an index with specific options\nCREATE INDEX idx_employee_hire_date\nON employees(hire_date)\nWHERE hire_date > '2020-01-01';`,
        practiceQuestion: "Write SQL queries to: 1) Create an index on the 'department_id' column of the employees table, 2) Create a composite index on both 'last_name' and 'first_name' columns, 3) Check if the index improved the query performance by analyzing a SELECT query that filters by department_id.",
        initialCode: `-- Write your CREATE INDEX queries\n\n-- Write a SELECT query that would benefit from the index\n`,
        expectedOutput: "Indexes created successfully.",
        completed: false
      }
    ]
  }
};
