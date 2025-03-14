
import { useState, useEffect } from "react";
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

// Utility for safely executing code
const createSandbox = () => {
  // In a real app, this would be a secure sandbox
  // For now, we'll just simulate an execution environment
  return {
    // Function to run Python code
    runPython: (code: string): Promise<{ output: string; error: boolean }> => {
      return new Promise((resolve) => {
        // Simulate processing time
        setTimeout(() => {
          try {
            // Simple Python interpreter simulation
            let output = "";
            const lines = code.split("\n");
            
            for (const line of lines) {
              // Handle print statements
              if (line.trim().startsWith("print(")) {
                const match = line.match(/print\((.*)\)/);
                if (match && match[1]) {
                  let content = match[1].trim();
                  
                  // Handle string literals
                  if ((content.startsWith('"') && content.endsWith('"')) || 
                      (content.startsWith("'") && content.endsWith("'"))) {
                    output += content.substring(1, content.length - 1) + "\n";
                  } 
                  // Handle basic expressions
                  else if (!isNaN(Number(content))) {
                    output += content + "\n";
                  }
                  // Handle basic expressions like addition
                  else if (content.includes("+") || content.includes("-") || 
                           content.includes("*") || content.includes("/")) {
                    try {
                      // Very unsafe - in a real app this would be properly sandboxed
                      // eslint-disable-next-line no-eval
                      const result = eval(content);
                      output += result + "\n";
                    } catch (e) {
                      output += "Error evaluating expression\n";
                    }
                  } else {
                    output += "[Variable or expression output]\n";
                  }
                }
              }
              // Handle function definitions and calls
              else if (line.includes("def ") || line.includes("class ") || 
                       line.trim().startsWith("if ") || line.trim().startsWith("for ") || 
                       line.trim().startsWith("while ")) {
                // We're just simulating, so don't actually execute
                // Just acknowledge the structures
                if (output.indexOf("[Code structure detected]") === -1) {
                  output += "[Code structure detected]\n";
                }
              }
            }

            if (output.trim() === "") {
              output = "[No output]";
            }
            
            resolve({ output, error: false });
          } catch (error) {
            resolve({ 
              output: `Error executing Python code: ${error instanceof Error ? error.message : String(error)}`, 
              error: true 
            });
          }
        }, 500);
      });
    },
    
    // Function to run SQL code
    runSQL: (query: string): Promise<{ output: string; error: boolean }> => {
      return new Promise((resolve) => {
        // Simulate processing time
        setTimeout(() => {
          try {
            let output = "";
            const normalizedQuery = query.toLowerCase().trim();
            
            // Handle SELECT queries
            if (normalizedQuery.startsWith("select")) {
              if (normalizedQuery.includes("from employees")) {
                output = `
ID  | NAME      | POSITION      | SALARY
-----------------------------------------
1   | John Doe  | Developer     | 75000
2   | Jane Smith| Designer      | 65000
3   | Bob Jones | Manager       | 85000
4   | Alice Wu  | Data Analyst  | 70000
5   | Sam Lee   | Developer     | 72000
                `;
              } else if (normalizedQuery.includes("from departments")) {
                output = `
ID  | NAME          | LOCATION
-----------------------------------------
1   | Engineering   | Floor 3
2   | Design        | Floor 2
3   | Marketing     | Floor 1
4   | HR            | Floor 1
                `;
              } else {
                output = "[Query executed - no results to display]";
              }
            } 
            // Handle INSERT queries
            else if (normalizedQuery.startsWith("insert")) {
              output = "1 row(s) affected.";
            }
            // Handle UPDATE queries
            else if (normalizedQuery.startsWith("update")) {
              output = "2 row(s) affected.";
            }
            // Handle DELETE queries
            else if (normalizedQuery.startsWith("delete")) {
              output = "1 row(s) affected.";
            }
            // Handle CREATE TABLE
            else if (normalizedQuery.includes("create table")) {
              output = "Table created successfully.";
            }
            // Handle unsafe commands
            else if (normalizedQuery.includes("drop table") || 
                    normalizedQuery.includes("drop database") ||
                    normalizedQuery.includes("truncate table")) {
              resolve({ 
                output: "Error: Operation not permitted in practice environment",
                error: true
              });
              return;
            }
            else {
              output = "Query executed successfully.";
            }
            
            resolve({ output, error: false });
          } catch (error) {
            resolve({ 
              output: `Error executing SQL query: ${error instanceof Error ? error.message : String(error)}`, 
              error: true 
            });
          }
        }, 500);
      });
    }
  };
};

// Sample challenges data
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
  const [hasError, setHasError] = useState(false);
  const { toast } = useToast();
  const [code, setCode] = useState("");
  const [sandbox] = useState(createSandbox());

  const currentChallenge = challenges[language][difficulty as keyof typeof challenges.python];

  useEffect(() => {
    // Initialize code when language or difficulty changes
    setCode(challenges[language][difficulty as keyof typeof challenges.python].initialCode);
    setOutput("");
  }, [language, difficulty]);

  const handleLanguageChange = (value: "python" | "sql") => {
    setLanguage(value);
  };

  const handleDifficultyChange = (value: string) => {
    setDifficulty(value);
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    
    try {
      // Execute the code based on the selected language
      const result = language === "python" 
        ? await sandbox.runPython(code)
        : await sandbox.runSQL(code);
      
      setOutput(result.output);
      setHasError(result.error);
      
      toast({
        title: result.error ? "Execution completed with errors" : "Code executed successfully",
        description: result.error 
          ? "Your code ran but encountered errors." 
          : "Your code has been executed successfully.",
        variant: result.error ? "destructive" : "default",
      });
    } catch (error) {
      setOutput(`Unexpected error: ${error instanceof Error ? error.message : String(error)}`);
      setHasError(true);
      
      toast({
        title: "Execution failed",
        description: "An unexpected error occurred while running your code.",
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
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
                  <OutputTerminal output={output} isLoading={isRunning} error={hasError} />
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
