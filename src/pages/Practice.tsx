
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { Code, Database, BookOpen, Sparkles, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeEditor from "@/components/CodeEditor";
import OutputTerminal from "@/components/OutputTerminal";

const Practice = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const [language, setLanguage] = useState<"python" | "sql">("python");
  const [difficulty, setDifficulty] = useState<string>("easy");
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");
  const { toast } = useToast();

  // Sample challenges
  const challenges = {
    python: {
      easy: {
        title: "Print Hello World",
        description: "Write a Python function that prints 'Hello, World!'",
        initialCode: "def hello_world():\n    # Your code here\n    pass\n\n# Call your function\nhello_world()",
        testCases: [
          { input: "", expectedOutput: "Hello, World!" }
        ]
      },
      medium: {
        title: "Sum of Two Numbers",
        description: "Write a Python function that takes two numbers and returns their sum.",
        initialCode: "def sum_two_numbers(a, b):\n    # Your code here\n    pass\n\n# Test cases\nprint(sum_two_numbers(5, 3))\nprint(sum_two_numbers(-1, 1))",
        testCases: [
          { input: "5, 3", expectedOutput: "8" },
          { input: "-1, 1", expectedOutput: "0" }
        ]
      },
      hard: {
        title: "Fibonacci Sequence",
        description: "Write a Python function that returns the nth number in the Fibonacci sequence.",
        initialCode: "def fibonacci(n):\n    # Your code here\n    pass\n\n# Test cases\nprint(fibonacci(1))\nprint(fibonacci(5))\nprint(fibonacci(10))",
        testCases: [
          { input: "1", expectedOutput: "1" },
          { input: "5", expectedOutput: "5" },
          { input: "10", expectedOutput: "55" }
        ]
      }
    },
    sql: {
      easy: {
        title: "Select All Employees",
        description: "Write a SQL query to select all employees from the 'employees' table.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "All employees selected" }
        ]
      },
      medium: {
        title: "Filter Employees by Salary",
        description: "Write a SQL query to select employees with a salary greater than $50,000.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Filtered employees by salary" }
        ]
      },
      hard: {
        title: "Join Tables and Group Results",
        description: "Write a SQL query to join the employees and departments tables, then group results by department and count employees in each.",
        initialCode: "-- Your code here",
        testCases: [
          { input: "", expectedOutput: "Grouped results by department" }
        ]
      }
    }
  };

  const [code, setCode] = useState(challenges.python.easy.initialCode);
  const currentChallenge = challenges[language][difficulty as keyof typeof challenges.python];

  const handleLanguageChange = (value: "python" | "sql") => {
    setLanguage(value);
    setCode(challenges[value][difficulty as keyof typeof challenges.python].initialCode);
  };

  const handleDifficultyChange = (value: string) => {
    setDifficulty(value);
    setCode(challenges[language][value as keyof typeof challenges.python].initialCode);
  };

  const runCode = () => {
    setIsRunning(true);
    setOutput("");
    
    // Simulating execution time
    setTimeout(() => {
      let result;
      
      if (language === "python") {
        result = executePythonCode(code);
      } else {
        result = executeSQLQuery(code);
      }
      
      setOutput(result);
      setIsRunning(false);
      
      toast({
        title: "Code executed successfully",
        description: "Your code has been executed.",
      });
    }, 1000);
  };

  // This is a simulation of Python code execution
  // In a real app, this would be handled by a backend service
  const executePythonCode = (code: string) => {
    try {
      // For demo purposes, we'll handle some simple cases
      if (language === "python") {
        if (difficulty === "easy") {
          if (code.includes('print("Hello, World!")') || code.includes("print('Hello, World!')")) {
            return "Hello, World!";
          }
        } else if (difficulty === "medium") {
          if (code.includes("return a + b") || code.includes("return b + a")) {
            return "8\n0";
          }
        } else if (difficulty === "hard") {
          if (code.includes("return fibonacci(n-1) + fibonacci(n-2)")) {
            return "1\n5\n55";
          }
        }
      }
      
      return "Code executed, but didn't match expected output. Try again!";
    } catch (error) {
      return `Error: ${error}`;
    }
  };

  // This is a simulation of SQL query execution
  // In a real app, this would be handled by a backend service
  const executeSQLQuery = (query: string) => {
    try {
      // For demo purposes, we'll handle some simple cases
      if (language === "sql") {
        if (difficulty === "easy") {
          if (query.toLowerCase().includes("select * from employees")) {
            return `
ID  | NAME      | POSITION      | SALARY
-----------------------------------------
1   | John Doe  | Developer     | 75000
2   | Jane Smith| Designer      | 65000
3   | Bob Jones | Manager       | 85000
4   | Alice Wu  | Data Analyst  | 70000
5   | Sam Lee   | Developer     | 72000
            `;
          }
        } else if (difficulty === "medium") {
          if (query.toLowerCase().includes("select") && 
              query.toLowerCase().includes("from employees") && 
              query.toLowerCase().includes("where salary > 50000")) {
            return `
ID  | NAME      | POSITION      | SALARY
-----------------------------------------
1   | John Doe  | Developer     | 75000
2   | Jane Smith| Designer      | 65000
3   | Bob Jones | Manager       | 85000
4   | Alice Wu  | Data Analyst  | 70000
5   | Sam Lee   | Developer     | 72000
            `;
          }
        } else if (difficulty === "hard") {
          if (query.toLowerCase().includes("join") && 
              query.toLowerCase().includes("group by") && 
              query.toLowerCase().includes("count")) {
            return `
DEPARTMENT       | EMPLOYEE_COUNT
---------------------------------
Engineering      | 8
Design           | 4
Marketing        | 3
HR               | 2
            `;
          }
        }
      }
      
      return "Query executed, but didn't match expected output. Try again!";
    } catch (error) {
      return `Error: ${error}`;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-7xl">
          <div className="mb-8 space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Practice Coding</h1>
            <p className="text-muted-foreground">
              Enhance your coding skills by solving SQL and Python challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Challenge Settings</CardTitle>
                <CardDescription>
                  Select your preferred language and difficulty
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Programming Language</label>
                  <Tabs defaultValue={language} onValueChange={(value) => handleLanguageChange(value as "python" | "sql")} className="w-full">
                    <TabsList className="grid grid-cols-2 w-full">
                      <TabsTrigger value="python" className="flex items-center gap-1">
                        <Code className="h-4 w-4" />
                        Python
                      </TabsTrigger>
                      <TabsTrigger value="sql" className="flex items-center gap-1">
                        <Database className="h-4 w-4" />
                        SQL
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Difficulty Level</label>
                  <Select value={difficulty} onValueChange={handleDifficultyChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter className="flex-col space-y-4">
                <div className="w-full p-4 rounded-lg bg-muted">
                  <h3 className="font-medium mb-2 flex items-center gap-1">
                    <BookOpen className="h-4 w-4" />
                    Instructions
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">{currentChallenge.description}</p>
                  <div className="text-xs text-muted-foreground border-t pt-2 mt-2">
                    <div className="font-medium mb-1">Example Output:</div>
                    <pre className="bg-muted p-2 rounded text-xs whitespace-pre-wrap">
                      {currentChallenge.testCases[0].expectedOutput}
                    </pre>
                  </div>
                </div>
                <Button 
                  onClick={runCode} 
                  className="w-full" 
                  disabled={isRunning}
                >
                  {isRunning ? (
                    <>Running...</>
                  ) : (
                    <>
                      <Play className="mr-2 h-4 w-4" />
                      Run Code
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
            
            {/* Editor and Output */}
            <div className="lg:col-span-3 space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5" />
                      {currentChallenge.title}
                    </span>
                    <span className={`text-xs rounded-full px-2 py-0.5 ${
                      difficulty === "easy" 
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : difficulty === "medium"
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                    }`}>
                      {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CodeEditor 
                    language={language} 
                    code={code} 
                    onChange={setCode} 
                  />
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle>Output</CardTitle>
                </CardHeader>
                <CardContent>
                  <OutputTerminal output={output} isLoading={isRunning} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Practice;
