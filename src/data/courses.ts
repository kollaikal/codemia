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
  sql: Course;
}

// Sample courses data
export const courses: CourseCollection = {
  python: {
    id: "python",
    title: "Python Programming",
    description: "Learn Python programming from the basics to advanced concepts",
    totalLessons: 35,
    completedLessons: 0,
    progress: 0,
    lessons: [
      {
        id: 1,
        title: "Introduction to Python",
        shortDescription: "Getting started with Python programming",
        description: "Learn the basics of Python programming language",
        level: "beginner",
        explanation: `
          <p>Python is a high-level, interpreted programming language known for its readability and simplicity.</p>
          <p>It was created by Guido van Rossum and first released in 1991.</p>
          <p>Python's philosophy emphasizes code readability with its notable use of significant whitespace.</p>
          <h4>Key Features of Python:</h4>
          <ul>
            <li>Easy to learn and use</li>
            <li>Readable and maintainable code</li>
            <li>Extensive standard library</li>
            <li>Supports multiple programming paradigms</li>
            <li>Interpreted language (no compilation needed)</li>
          </ul>
          <h4>Use Cases for Python:</h4>
          <ul>
            <li>Web Development (Django, Flask)</li>
            <li>Data Analysis and Visualization (Pandas, Matplotlib)</li>
            <li>Machine Learning and AI (TensorFlow, PyTorch)</li>
            <li>Automation and Scripting</li>
            <li>Game Development</li>
            <li>IoT Applications</li>
          </ul>
          <p>Python is widely used by companies like Google, NASA, Dropbox, Netflix, and Instagram, making it one of the most in-demand programming skills.</p>
        `,
        exampleCode: `# This is a simple Python program\nprint("Hello, World!")`,
        practiceQuestion: "Write a Python program that prints 'Hello, Python!' to the console.",
        initialCode: `# Write your code here\n`,
        expectedOutput: "Hello, Python!",
        completed: false
      },
      {
        id: 2,
        title: "Variables and Data Types",
        shortDescription: "Understanding variables and basic data types",
        description: "Learn how to use variables and different data types in Python",
        level: "beginner",
        explanation: `
          <p>Variables in Python are used to store data values. Unlike other programming languages, Python has no command for declaring a variable. A variable is created the moment you first assign a value to it.</p>
          <h4>Python's Basic Data Types:</h4>
          <ul>
            <li><strong>Integers:</strong> Whole numbers like 3, 100, -5</li>
            <li><strong>Floats:</strong> Decimal numbers like 3.14, 0.001, -2.5</li>
            <li><strong>Strings:</strong> Text enclosed in quotes like "hello", 'Python'</li>
            <li><strong>Booleans:</strong> True or False values</li>
          </ul>
          <p>Python uses dynamic typing, meaning you don't need to declare the type of a variable when you create it.</p>
          <h4>When to use different data types:</h4>
          <ul>
            <li>Use integers for counting, indexing, or representing whole quantities</li>
            <li>Use floats for mathematical operations requiring decimal precision</li>
            <li>Use strings for text processing, displaying messages, or working with data that won't be calculated</li>
            <li>Use booleans for conditional logic, flags, or control flow</li>
          </ul>
          <p>Choosing the right data type is important for memory efficiency and avoiding type errors in operations.</p>
        `,
        exampleCode: `# Integer variable\nage = 25\n\n# Float variable\nheight = 1.75\n\n# String variable\nname = "Alice"\n\n# Boolean variable\nis_student = True\n\n# Print all variables\nprint(f"Name: {name}, Age: {age}, Height: {height}m, Student: {is_student}")`,
        practiceQuestion: "Create variables for age (integer), name (string), and salary (float), then print them using an f-string.",
        initialCode: `# Create your variables here\n\n# Print them using an f-string`,
        expectedOutput: "Name: John, Age: 30, Salary: 50000.0",
        completed: false
      },
      {
        id: 3,
        title: "Lists and Dictionaries",
        shortDescription: "Working with collections of data",
        description: "Learn how to use lists and dictionaries in Python",
        level: "beginner",
        explanation: `
          <p>Lists and dictionaries are two of the most commonly used data structures in Python.</p>
          <h4>Lists:</h4>
          <p>Lists are ordered, changeable collections that allow duplicate members. They are created using square brackets [].</p>
          <h4>Dictionaries:</h4>
          <p>Dictionaries are unordered, changeable collections of key-value pairs. They are created using curly braces {}.</p>
        `,
        exampleCode: `# Creating a list\nfruits = ["apple", "banana", "cherry"]\n\n# Accessing items\nprint(fruits[0])  # Output: apple\n\n# Changing an item\nfruits[1] = "orange"\nprint(fruits)  # Output: ["apple", "orange", "cherry"]\n\n# Creating a dictionary\nperson = {\n    "name": "John",\n    "age": 30,\n    "city": "New York"\n}\n\n# Accessing items\nprint(person["name"])  # Output: John\n\n# Adding a new key-value pair\nperson["email"] = "john@example.com"\nprint(person)`,
        practiceQuestion: "Create a list of three colors and a dictionary with keys for 'name', 'age', and 'occupation'. Then print the second color and the person's occupation.",
        initialCode: `# Create a list of colors\n\n# Create a dictionary for a person\n\n# Print the second color and the occupation`,
        expectedOutput: "Second color: green\nOccupation: Engineer",
        completed: false
      },
      {
        id: 4,
        title: "Control Flow: If Statements",
        shortDescription: "Making decisions in your code",
        description: "Learn how to use if-elif-else statements for decision making",
        level: "beginner",
        explanation: `
          <p>Control flow statements allow you to control the execution of your code based on certain conditions.</p>
          <p>The <code>if</code> statement is one of the most commonly used control flow statements. It allows you to execute a block of code only if a specified condition is true.</p>
          <h4>Basic Syntax:</h4>
          <pre>
if condition:
    # code to execute if condition is true
elif another_condition:
    # code to execute if another_condition is true
else:
    # code to execute if no conditions are true
          </pre>
          <p>The <code>elif</code> and <code>else</code> blocks are optional.</p>
        `,
        exampleCode: `# Simple if statement\nage = 18\n\nif age < 18:\n    print("You are a minor")\nelse:\n    print("You are an adult")\n\n# If-elif-else statement\ngrade = 85\n\nif grade >= 90:\n    print("A")\nelif grade >= 80:\n    print("B")\nelif grade >= 70:\n    print("C")\nelif grade >= 60:\n    print("D")\nelse:\n    print("F")`,
        practiceQuestion: "Write a program that takes a temperature in Celsius and prints 'Freezing' if it's below 0, 'Cold' if it's between 0 and 10, 'Moderate' if it's between 10 and 25, and 'Hot' if it's above 25.",
        initialCode: `# Define the temperature\ntemperature = 15\n\n# Write your if-elif-else statement here`,
        expectedOutput: "Moderate",
        completed: false
      },
      {
        id: 5,
        title: "Loops in Python",
        shortDescription: "Repeating code with loops",
        description: "Learn how to use for and while loops to repeat code execution",
        level: "beginner",
        explanation: `
          <p>Loops are used to repeat a block of code multiple times. Python has two main types of loops: <code>for</code> loops and <code>while</code> loops.</p>
          <h4>For Loops:</h4>
          <p>A for loop is used to iterate over a sequence (like a list, tuple, dictionary, set, or string).</p>
          <pre>
for item in sequence:
    # code to execute for each item
          </pre>
          <h4>While Loops:</h4>
          <p>A while loop executes a block of code as long as a specified condition is true.</p>
          <pre>
while condition:
    # code to execute while condition is true
          </pre>
        `,
        exampleCode: `# For loop with a list\nfruits = ["apple", "banana", "cherry"]\n\nfor fruit in fruits:\n    print(f"I like {fruit}s")\n\n# For loop with range\nfor i in range(5):\n    print(i)  # Prints 0, 1, 2, 3, 4\n\n# While loop\ncount = 0\n\nwhile count < 5:\n    print(count)\n    count += 1  # Increment count`,
        practiceQuestion: "Write a program that uses a for loop to print the first 5 square numbers (1, 4, 9, 16, 25).",
        initialCode: `# Write your code here to print the first 5 square numbers`,
        expectedOutput: "1\n4\n9\n16\n25",
        completed: false
      },
      {
        id: 6,
        title: "Functions in Python",
        shortDescription: "Creating reusable blocks of code",
        description: "Learn how to define and use functions for code organization and reusability",
        level: "beginner",
        explanation: `
          <p>Functions are blocks of code that only run when they are called. You can pass data, known as parameters, into a function. Functions can return data as a result.</p>
          <h4>Defining a Function:</h4>
          <pre>
def function_name(parameters):
    # code to execute
    return value  # optional
          </pre>
          <h4>Calling a Function:</h4>
          <pre>
function_name(arguments)
          </pre>
        `,
        exampleCode: `# Defining a simple function\ndef greet(name):\n    return f"Hello, {name}!"\n\n# Calling the function\nprint(greet("Alice"))  # Output: Hello, Alice!\n\n# Function with multiple parameters\ndef add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)  # Output: 8\n\n# Function with default parameter value\ndef greet_with_default(name="Guest"):\n    return f"Hello, {name}!"\n\nprint(greet_with_default())  # Output: Hello, Guest!\nprint(greet_with_default("Bob"))  # Output: Hello, Bob!`,
        practiceQuestion: "Write a function called calculate_area that takes the radius of a circle as a parameter and returns its area. Then call this function with radius 5. (Use 3.14 for π)",
        initialCode: `# Define your function here\n\n\n# Call your function with radius 5`,
        expectedOutput: "78.5",
        completed: false
      },
      {
        id: 7,
        title: "Object-Oriented Programming",
        shortDescription: "Introduction to classes and objects",
        description: "Learn the basics of object-oriented programming with Python classes",
        level: "intermediate",
        explanation: `
          <p>Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects", which can contain data and code that manipulates that data.</p>
          <h4>Classes and Objects:</h4>
          <p>A class is a blueprint for creating objects. An object is an instance of a class.</p>
          <pre>
class ClassName:
    # class attributes
    
    def __init__(self, parameters):
        # instance attributes
        
    def method_name(self, parameters):
        # method code
          </pre>
          <p>The <code>__init__</code> method is a special method that is called when an object is created from the class. It is used to initialize the attributes of the class.</p>
        `,
        exampleCode: `# Defining a class\nclass Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def greet(self):\n        return f"Hello, my name is {self.name} and I am {self.age} years old."\n\n# Creating objects\nperson1 = Person("Alice", 30)\nperson2 = Person("Bob", 25)\n\n# Calling methods\nprint(person1.greet())  # Output: Hello, my name is Alice and I am 30 years old.\nprint(person2.greet())  # Output: Hello, my name is Bob and I am 25 years old.`,
        practiceQuestion: "Create a class called Rectangle with attributes for width and height. Add a method called area that returns the area of the rectangle. Create an instance with width 5 and height 4, then print its area.",
        initialCode: `# Define your Rectangle class here\n\n\n# Create an instance of Rectangle\n\n# Print the area`,
        expectedOutput: "Area: 20",
        completed: false
      },
      {
        id: 8,
        title: "Working with Files",
        shortDescription: "Reading from and writing to files",
        description: "Learn how to read from and write to files in Python",
        level: "intermediate",
        explanation: `
          <p>File handling is an important part of any application. Python has several functions for creating, reading, updating, and deleting files.</p>
          <h4>Opening a File:</h4>
          <pre>
file = open("filename.txt", "mode")
          </pre>
          <p>The mode parameter specifies how the file should be opened:</p>
          <ul>
            <li>"r" - Read (default)</li>
            <li>"w" - Write (overwrites existing content)</li>
            <li>"a" - Append (adds to existing content)</li>
            <li>"x" - Create (creates a new file, fails if file exists)</li>
          </ul>
          <h4>Closing a File:</h4>
          <pre>
file.close()
          </pre>
          <p>It's important to close files when you're done with them. A better way to work with files is using the <code>with</code> statement, which automatically closes the file:</p>
          <pre>
with open("filename.txt", "mode") as file:
    # file operations
          </pre>
        `,
        exampleCode: `# Writing to a file\nwith open("example.txt", "w") as file:\n    file.write("Hello, World!\\n")\n    file.write("This is a line of text.\\n")\n\n# Reading from a file\nwith open("example.txt", "r") as file:\n    content = file.read()\n    print(content)\n\n# Reading line by line\nwith open("example.txt", "r") as file:\n    for line in file:\n        print(line.strip())  # strip() removes the newline character`,
        practiceQuestion: "Write a program that creates a file called 'numbers.txt' and writes the numbers 1 to 5 on separate lines. Then read the file and print its contents.",
        initialCode: `# Write your code here to create and write to the file\n\n# Then read and print the file contents`,
        expectedOutput: "1\n2\n3\n4\n5",
        completed: false
      },
      {
        id: 9,
        title: "Exception Handling",
        shortDescription: "Dealing with errors gracefully",
        description: "Learn how to use try-except blocks to handle exceptions in Python",
        level: "intermediate",
        explanation: `
          <p>Exceptions are errors that occur during the execution of a program. Exception handling allows you to gracefully deal with these errors.</p>
          <h4>Try-Except Block:</h4>
          <pre>
try:
    # code that might raise an exception
except ExceptionType:
    # code to handle the exception
          </pre>
          <p>You can have multiple <code>except</code> blocks to handle different types of exceptions. You can also use a general <code>except</code> block to catch all exceptions.</p>
          <h4>Finally Block:</h4>
          <pre>
try:
    # code that might raise an exception
except ExceptionType:
    # code to handle the exception
finally:
    # code that always executes, regardless of whether an exception occurred
          </pre>
        `,
        exampleCode: `# Division by zero example\ntry:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print("Error: Division by zero is not allowed.")\n\n# Multiple exceptions\ntry:\n    number = int(input("Enter a number: "))\n    result = 10 / number\n    print(f"Result: {result}")\nexcept ValueError:\n    print("Error: You did not enter a valid number.")\nexcept ZeroDivisionError:\n    print("Error: Division by zero is not allowed.")\nexcept:\n    print("Something else went wrong.")\n\n# Try-except-else-finally\ntry:\n    number = int("10")\nexcept ValueError:\n    print("Invalid conversion.")\nelse:\n    print(f"Conversion successful: {number}")\nfinally:\n    print("This always executes.")`,
        practiceQuestion: "Write a program that asks the user to enter a number, converts it to an integer, and then divides 100 by that number. Use try-except blocks to handle possible exceptions (ValueError for non-integer input and ZeroDivisionError for zero input).",
        initialCode: `# Write your code here\n# For testing purposes, use the following line to simulate user input:\n# user_input = "0"  # This would trigger a ZeroDivisionError`,
        expectedOutput: "Error: Division by zero is not allowed.",
        completed: false
      },
      {
        id: 10,
        title: "List Comprehensions",
        shortDescription: "Creating lists efficiently",
        description: "Learn how to use list comprehensions to create lists in a concise way",
        level: "intermediate",
        explanation: `
          <p>List comprehensions provide a concise way to create lists based on existing lists or other iterables.</p>
          <h4>Basic Syntax:</h4>
          <pre>
new_list = [expression for item in iterable if condition]
          </pre>
          <p>The <code>if condition</code> part is optional.</p>
        `,
        exampleCode: `# Simple list comprehension\nnumbers = [1, 2, 3, 4, 5]\nsquared = [x**2 for x in numbers]\nprint(squared)  # Output: [1, 4, 9, 16, 25]\n\n# List comprehension with condition\neven_squared = [x**2 for x in numbers if x % 2 == 0]\nprint(even_squared)  # Output: [4, 16]\n\n# List comprehension with multiple conditions\nspecial_numbers = [x for x in range(1, 21) if x % 2 == 0 if x % 3 == 0]\nprint(special_numbers)  # Output: [6, 12, 18]\n\n# Nested list comprehension\nmatrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nflattened = [x for row in matrix for x in row]\nprint(flattened)  # Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]`,
        practiceQuestion: "Write a list comprehension that creates a list of the cubes of all odd numbers from 1 to 10.",
        initialCode: `# Write your list comprehension here`,
        expectedOutput: "[1, 27, 125, 343, 729]",
        completed: false
      },
      {
        id: 11,
        title: "Decorators",
        shortDescription: "Enhance function behavior with decorators",
        description: "Learn how to create and use decorators to modify function behavior",
        level: "advanced",
        explanation: `
          <p>Decorators are a powerful feature in Python that allow you to modify the behavior of functions or methods without changing their code.</p>
          <p>A decorator is a function that takes another function as an argument, adds some functionality, and returns the modified function.</p>
          <h4>Key Concepts:</h4>
          <ul>
            <li>Decorators are applied using the <code>@decorator_name</code> syntax above a function definition</li>
            <li>They allow for aspect-oriented programming, where you can separate cross-cutting concerns</li>
            <li>Common uses include timing functions, logging, access control, and caching</li>
          </ul>
          <p>Understanding decorators is essential for working with many Python frameworks, like Flask and Django, which use them extensively.</p>
        `,
        exampleCode: `# Define a decorator function\ndef my_decorator(func):\n    def wrapper():\n        print("Something is happening before the function is called.")\n        func()\n        print("Something is happening after the function is called.")\n    return wrapper\n\n# Apply the decorator\n@my_decorator\ndef say_hello():\n    print("Hello!")\n\n# Call the decorated function\nsay_hello()`,
        practiceQuestion: "Create a timing decorator that measures and prints how long a function takes to execute. Then apply it to a function that calculates the sum of the first n numbers.",
        initialCode: `# Define your decorator here\n\n\n# Define a function that calculates the sum of the first n numbers\n# and apply your decorator to it\n\n\n# Call your function with n=1000000`,
        expectedOutput: "Function took",
        completed: false
      },
      {
        id: 12,
        title: "Context Managers",
        shortDescription: "Manage resources with context managers",
        description: "Learn how to create and use context managers for resource management",
        level: "advanced",
        explanation: `
          <p>Context managers are a powerful Python feature for managing resources like file operations, database connections, and locks.</p>
          <p>They use the <code>with</code> statement to ensure resources are properly acquired and released, regardless of whether an exception occurs.</p>
          <h4>Key Benefits:</h4>
          <ul>
            <li>Automatic cleanup of resources (files close, connections terminate, locks release)</li>
            <li>Simplified error handling with cleaner code</li>
            <li>Reduced risk of resource leaks</li>
          </ul>
          <p>There are two ways to create context managers:</p>
          <ol>
            <li>Using a class with <code>__enter__</code> and <code>__exit__</code> methods</li>
            <li>Using the <code>contextlib.contextmanager</code> decorator with generator functions</li>
          </ol>
        `,
        exampleCode: `# Class-based context manager\nclass MyContextManager:\n    def __init__(self, name):\n        self.name = name\n    \n    def __enter__(self):\n        print(f"Entering {self.name} context")\n        return self  # The object returned by __enter__ is assigned to the variable after 'as'\n    \n    def __exit__(self, exc_type, exc_val, exc_tb):\n        print(f"Exiting {self.name} context")\n        # Return False to propagate exceptions, True to suppress them\n        return False\n\n# Using the context manager\nwith MyContextManager("example") as cm:\n    print("Inside the context")\n\n# Using contextlib for a function-based context manager\nfrom contextlib import contextmanager\n\n@contextmanager\ndef my_context(name):\n    print(f"Entering {name} context")\n    try:\n        yield\n    finally:\n        print(f"Exiting {name} context")\n\nwith my_context("function-based"):\n    print("Inside the function-based context")`,
        practiceQuestion: "Create a context manager called 'Timer' that measures the time spent inside the context and prints it when exiting. Use it to time a loop that sleeps briefly 10 times.",
        initialCode: `import time\n\n# Create your Timer context manager here\n\n\n# Use your Timer to time a loop that sleeps briefly 10 times\n`,
        expectedOutput: "seconds",
        completed: false
      },
      {
        id: 13,
        title: "Generators and Iterators",
        shortDescription: "Efficient sequence generation",
        description: "Learn how to use generators and iterators for memory-efficient sequence processing",
        level: "advanced",
        explanation: `
          <p>Generators and iterators are essential tools for memory-efficient sequence processing in Python, especially when working with large datasets.</p>
          <h4>Iterators:</h4>
          <ul>
            <li>Objects that implement the iterator protocol with <code>__iter__</code> and <code>__next__</code> methods</li>
            <li>Allow traversing a collection one item at a time</li>
            <li>Raise <code>StopIteration</code> when there are no more items</li>
          </ul>
          <h4>Generators:</h4>
          <ul>
            <li>Special functions that use <code>yield</code> instead of <code>return</code></li>
            <li>Automatically implement the iterator protocol</li>
            <li>Maintain their state between calls</li>
            <li>Generate values on-the-fly without storing the entire sequence in memory</li>
          </ul>
          <p>Generator expressions are similar to list comprehensions but use parentheses instead of square brackets and generate items one at a time.</p>
        `,
        exampleCode: `# Simple generator function\ndef count_up_to(max):\n    count = 1\n    while count <= max:\n        yield count\n        count += 1\n\n# Using the generator\nfor number in count_up_to(5):\n    print(number)\n\n# Generator expression\nsquares = (x**2 for x in range(1, 6))\nfor square in squares:\n    print(square)\n\n# Custom iterator class\nclass Countdown:\n    def __init__(self, start):\n        self.start = start\n        \n    def __iter__(self):\n        return self\n        \n    def __next__(self):\n        if self.start <= 0:\n            raise StopIteration\n        self.start -= 1\n        return self.start + 1\n\n# Using the iterator\nfor num in Countdown(3):\n    print(num)`,
        practiceQuestion: "Create a generator function called 'fibonacci' that yields Fibonacci numbers up to a specified limit. Then use it to print the Fibonacci sequence up to 100.",
        initialCode: `# Write your fibonacci generator function here\n\n\n# Use your generator to print Fibonacci numbers up to 100\n`,
        expectedOutput: "1\n1\n2\n3\n5\n8\n13\n21\n34\n55\n89",
        completed: false
      },
      {
        id: 14,
        title: "Metaclasses",
        shortDescription: "Classes that create classes",
        description: "Explore the advanced concept of metaclasses in Python",
        level: "advanced",
        explanation: `
          <p>Metaclasses are one of Python's most advanced features, often described as "the classes that define classes."</p>
          <p>In Python, classes are themselves objects, and every class has a metaclass that defines how the class behaves. The default metaclass is <code>type</code>.</p>
          <h4>Key Concepts:</h4>
          <ul>
            <li>Metaclasses are used to control how classes are created</li>
            <li>They can modify class attributes, methods, and behavior</li>
            <li>Common use cases include API creation, registry patterns, and framework development</li>
            <li>Metaclasses are executed during class definition, not instance creation</li>
          </ul>
          <p>While powerful, metaclasses are rarely needed in everyday coding. As Tim Peters (creator of Python's sorting algorithm) said: "Metaclasses are deeper magic than 99% of users should ever worry about."</p>
        `,
        exampleCode: `# Basic metaclass example\nclass Meta(type):\n    def __new__(mcs, name, bases, attrs):\n        # Add a new method to the class\n        attrs['added_method'] = lambda self: f"This method was added to {self.__class__.__name__}"\n        # Print some debug info\n        print(f"Creating class {name} with metaclass {mcs.__name__}")\n        return super().__new__(mcs, name, bases, attrs)\n\n# Use the metaclass\nclass MyClass(metaclass=Meta):\n    def __init__(self, value):\n        self.value = value\n        \n    def original_method(self):\n        return f"Original method with value: {self.value}"\n\n# Create an instance\nobj = MyClass(42)\nprint(obj.original_method())\nprint(obj.added_method())\n\n# Another example: Singleton metaclass\nclass Singleton(type):\n    _instances = {}\n    \n    def __call__(cls, *args, **kwargs):\n        if cls not in cls._instances:\n            cls._instances[cls] = super().__call__(*args, **kwargs)\n        return cls._instances[cls]\n\nclass Database(metaclass=Singleton):\n    def __init__(self, connection_string):\n        self.connection_string = connection_string\n        print(f"Initializing database with {connection_string}")\n\n# Both variables refer to the same instance\ndb1 = Database("first connection")\ndb2 = Database("second connection")  # This won't create a new instance\nprint(db1 is db2)  # True`,
        practiceQuestion: "Create a metaclass called 'ValidationMeta' that checks if all method names in a class start with a specified prefix. If they don't, raise a TypeError. Then create a class using this metaclass where all methods must start with 'validate_'.",
        initialCode: `# Define your ValidationMeta metaclass here\n\n\n# Create a class using your metaclass\n# where all methods must start with 'validate_'\n\n\n# Create an instance and call a method`,
        expectedOutput: "method",
        completed: false
      },
      {
        id: 15,
        title: "Multithreading and Multiprocessing",
        shortDescription: "Parallel execution in Python",
        description: "Learn how to use threads and processes for concurrent execution",
        level: "advanced",
        explanation: `
          <p>Python offers several ways to achieve concurrent execution through multithreading and multiprocessing.</p>
          <h4>Threading:</h4>
          <ul>
            <li>Good for I/O-bound tasks (network, file operations)</li>
            <li>Limited by Global Interpreter Lock (GIL) for CPU-bound tasks</li>
            <li>Threads share memory space</li>
            <li>Used with the <code>threading</code> module</li>
          </ul>
          <h4>Multiprocessing:</h4>
          <ul>
            <li>Good for CPU-bound tasks</li>
            <li>Each process has its own Python interpreter and memory space</li>
            <li>Bypasses the GIL limitation</li>
            <li>Used with the <code>multiprocessing</code> module</li>
          </ul>
          <h4>Concurrent Execution Models:</h4>
          <ul>
            <li><strong>Thread Pool:</strong> Reuse a fixed number of threads to execute tasks</li>
            <li><strong>Process Pool:</strong> Similar to thread pool but with processes</li>
            <li><strong>Async I/O:</strong> Single-threaded concurrency with <code>asyncio</code></li>
          </ul>
          <p>The choice between threading and multiprocessing depends on your specific use case and the nature of your workload.</p>
        `,
        exampleCode: `import threading
import multiprocessing
import time
import concurrent.futures

# Simple threading example
def thread_task(name, delay):
    print(f"Thread {name} starting")
    time.sleep(delay)
    print(f"Thread {name} finished after {delay} seconds")

# Create and start threads
threads = []
for i in range(3):
    t = threading.Thread(target=thread_task, args=(i, i+1))
    threads.append(t)
    t.start()

# Wait for all threads to complete
for t in threads:
    t.join()

# Simple multiprocessing example
def process_task(name):
    print(f"Process {name} starting")
    time.sleep(2)
    return f"Process {name} result"

# Using a process pool
if __name__ == "__main__":  # Required for Windows
    with concurrent.futures.ProcessPoolExecutor(max_workers=3) as executor:
        futures = {executor.submit(process_task, i): i for i in range(3)}
        for future in concurrent.futures.as_completed(futures):
            idx = futures[future]
            print(f"Result from process {idx}: {future.result()}")`,
        practiceQuestion: "Create a program that uses both a ThreadPoolExecutor and a ProcessPoolExecutor to demonstrate their differences. Use the ThreadPoolExecutor for a simulated I/O-bound task (sleeping) and the ProcessPoolExecutor for a CPU-bound task (calculating prime numbers up to a given limit).",
        initialCode: `import concurrent.futures
import time
import math

# Function for I/O-bound task (simulated with sleep)
def io_bound_task(sec):
    # Implement this function
    pass

# Function for CPU-bound task (calculating primes)
def is_prime(n):
    # Implement this function
    pass

def cpu_bound_task(limit):
    # Implement this function
    pass

# Main function to compare thread and process pools
def main():
    # Use ThreadPoolExecutor for I/O-bound tasks
    
    # Use ProcessPoolExecutor for CPU-bound tasks
    
    pass

if __name__ == "__main__":
    main()`,
        expectedOutput: "ThreadPoolExecutor",
        completed: false
      }
    ]
  },
  sql: {
    id: "sql",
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
