
import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Code, Database, BookOpen, ChevronRight, Play, Trophy, CheckCircle, PlusCircle, AlertCircle, Zap, Bookmark, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeEditor from "@/components/CodeEditor";
import OutputTerminal from "@/components/OutputTerminal";
import SQLSchema from "@/components/SQLSchema";
import { useToast } from "@/components/ui/use-toast";
import { courses } from "@/data/courses";
import { DarkModeProps } from "@/types/common";
import CustomCurriculum from "@/components/CustomCurriculum";
import AuthGuard from "@/components/AuthGuard";
import { checkLoginRequired, addUserXP, getUserXP, getLevelXP } from "@/lib/utils";
import CertificateDialog from "@/components/CertificateDialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const Learn = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [activeTab, setActiveTab] = useState<"python" | "sql" | "custom">("python");
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [errorType, setErrorType] = useState<"runtime" | "syntax" | "type" | "general">("general");
  const [completedLesson, setCompletedLesson] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);
  const [userXP, setUserXP] = useState(getUserXP());
  const [bookmarkedLessons, setBookmarkedLessons] = useState<string[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams();

  // Initialize bookmarked lessons from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('codemia_bookmarks');
    if (saved) {
      try {
        setBookmarkedLessons(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading bookmarks:', e);
      }
    }
  }, []);

  // Save bookmarks to localStorage when they change
  useEffect(() => {
    localStorage.setItem('codemia_bookmarks', JSON.stringify(bookmarkedLessons));
  }, [bookmarkedLessons]);

  useEffect(() => {
    // Check login
    if (!checkLoginRequired()) return;
    
    if (courseId) {
      if (courseId === "custom") {
        setActiveTab("custom");
      } else {
        setActiveTab(courseId as "python" | "sql");
      }
    }
    if (lessonId) {
      const lessonIndex = parseInt(lessonId) - 1;
      setSelectedLesson(lessonIndex);
      if (activeTab !== "custom" && lessonIndex >= 0) {
        const lesson = courses[activeTab as "python" | "sql"].lessons[lessonIndex];
        if (lesson) {
          setCode(lesson.initialCode || "");
          setOutput("");
          setCompletedLesson(!!lesson.completed);
        }
      }
    }
    
    // Update user XP periodically
    const interval = setInterval(() => {
      setUserXP(getUserXP());
    }, 5000);
    
    return () => clearInterval(interval);
  }, [courseId, lessonId, activeTab]);

  const handleTabChange = (value: string) => {
    if (!checkLoginRequired()) return;
    
    setActiveTab(value as "python" | "sql" | "custom");
    setSelectedLesson(null);
    setCompletedLesson(false);
    
    if (value === "custom") {
      navigate("/learn/custom", { replace: true });
    } else {
      navigate(`/learn/${value}`, { replace: true });
    }
  };

  const handleSelectLesson = (lessonIndex: number) => {
    if (!checkLoginRequired()) return;
    
    setSelectedLesson(lessonIndex);
    setCompletedLesson(!!courses[activeTab as "python" | "sql"].lessons[lessonIndex].completed);
    navigate(`/learn/${activeTab}/${lessonIndex + 1}`, { replace: true });
    
    const lesson = courses[activeTab as "python" | "sql"].lessons[lessonIndex];
    setCode(lesson.initialCode || "");
    setOutput("");
  };

  const toggleBookmark = useCallback((lessonId: string) => {
    setBookmarkedLessons(current => {
      const isBookmarked = current.includes(lessonId);
      
      if (isBookmarked) {
        return current.filter(id => id !== lessonId);
      } else {
        toast({
          title: "Lesson Bookmarked",
          description: "You can find this lesson in your bookmarked lessons.",
        });
        return [...current, lessonId];
      }
    });
  }, [toast]);

  const checkCompletionCriteria = (result: { output: string; error: boolean }, lesson: any) => {
    if (result.error) return false;
    
    // Basic completion check - whether output is not empty and no errors
    if (result.output && !result.output.includes("[No output]") && 
        activeTab === "python" && lesson.expectedOutput) {
      // Compare with expected output (strip whitespace for flexibility)
      const normalizedOutput = result.output.trim().replace(/\s+/g, " ");
      const normalizedExpected = lesson.expectedOutput.trim().replace(/\s+/g, " ");
      
      return normalizedOutput.includes(normalizedExpected);
    }
    
    // More sophisticated checks could be added here
    return !result.error && result.output && !result.output.includes("[No output]");
  };

  const runCode = async () => {
    if (!checkLoginRequired()) return;
    if (!selectedLesson) return;
    
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    setErrorType("general");
    
    try {
      const sandbox = createSandbox();
      const result = activeTab === "python" 
        ? await sandbox.runPython(code)
        : await sandbox.runSQL(code);
      
      setOutput(result.output);
      setHasError(result.error);
      
      if (!result.error) {
        // Check if this completes the lesson
        const lesson = courses[activeTab as "python" | "sql"].lessons[selectedLesson];
        const isComplete = checkCompletionCriteria(result, lesson);
        
        if (isComplete && !lesson.completed) {
          // Mark lesson as completed in-memory
          lesson.completed = true;
          
          // Update completedLessons count
          courses[activeTab as "python" | "sql"].completedLessons += 1;
          
          // Calculate progress
          courses[activeTab as "python" | "sql"].progress = 
            (courses[activeTab as "python" | "sql"].completedLessons / 
             courses[activeTab as "python" | "sql"].totalLessons) * 100;
          
          setCompletedLesson(true);
          
          // Award XP
          const xpAmount = getLevelXP(lesson.level);
          addUserXP(xpAmount);
          setUserXP(getUserXP());
          
          toast({
            title: "Lesson Completed!",
            description: `Great job! You've earned ${xpAmount} XP.`,
            variant: "default",
          });
          
          // Check if all lessons of this level are completed for certificate
          const levelLessons = courses[activeTab as "python" | "sql"].lessons.filter(
            l => l.level === lesson.level
          );
          
          const allLevelLessonsCompleted = levelLessons.every(l => l.completed);
          if (allLevelLessonsCompleted) {
            setShowCertificate(true);
          }
        }
      }
      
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

  const createSandbox = () => {
    return {
      runPython: (code: string): Promise<{ output: string; error: boolean; errorType?: "runtime" | "syntax" | "type" | "general" }> => {
        return new Promise((resolve) => {
          setTimeout(() => {
            try {
              let output = "";
              let error = false;
              let errorType: "runtime" | "syntax" | "type" | "general" = "general";
              const lines = code.split("\n");
              
              // Check for syntax errors
              try {
                // Very basic syntax checking
                let openBrackets = 0;
                let openParens = 0;
                let openBraces = 0;
                
                for (const line of lines) {
                  openBrackets += (line.match(/\[/g) || []).length - (line.match(/\]/g) || []).length;
                  openParens += (line.match(/\(/g) || []).length - (line.match(/\)/g) || []).length;
                  openBraces += (line.match(/{/g) || []).length - (line.match(/}/g) || []).length;
                  
                  if (line.includes("print(") && !line.includes(")")) {
                    throw new Error("Syntax error: unclosed parenthesis in print statement");
                  }
                }
                
                if (openBrackets !== 0 || openParens !== 0 || openBraces !== 0) {
                  throw new Error("Syntax error: mismatched brackets, parentheses, or braces");
                }
              } catch (syntaxError) {
                error = true;
                errorType = "syntax";
                output = syntaxError instanceof Error ? syntaxError.message : String(syntaxError);
                setErrorType("syntax");
                resolve({ output, error, errorType });
                return;
              }
              
              // Basic type checking
              const variables: Record<string, string> = {};
              
              for (const line of lines) {
                const assignmentMatch = line.trim().match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.+)$/);
                if (assignmentMatch) {
                  const varName = assignmentMatch[1];
                  const value = assignmentMatch[2].trim();
                  
                  if (value.startsWith('"') || value.startsWith("'")) {
                    variables[varName] = "string";
                  } else if (!isNaN(Number(value))) {
                    variables[varName] = "number";
                  } else if (value === "True" || value === "False") {
                    variables[varName] = "boolean";
                  } else if (value.startsWith("[")) {
                    variables[varName] = "list";
                  } else if (value.startsWith("{")) {
                    variables[varName] = "dict";
                  }
                }
              }
              
              // Execute the code
              for (const line of lines) {
                if (line.trim().startsWith("print(")) {
                  const match = line.match(/print\((.*)\)/);
                  if (match && match[1]) {
                    let content = match[1].trim();
                    
                    // Type checking in print statements
                    if (variables[content]) {
                      if (variables[content] === "string") {
                        output += "[String variable output]\n";
                      } else if (variables[content] === "number") {
                        output += "[Number variable output]\n";
                      } else if (variables[content] === "list") {
                        output += "[List variable output]\n";
                      } else if (variables[content] === "dict") {
                        output += "[Dictionary variable output]\n";
                      } else {
                        output += "[Variable output]\n";
                      }
                    } 
                    else if ((content.startsWith('"') && content.endsWith('"')) || 
                        (content.startsWith("'") && content.endsWith("'"))) {
                      output += content.substring(1, content.length - 1) + "\n";
                    } 
                    else if (!isNaN(Number(content))) {
                      output += content + "\n";
                    }
                    else if (content.includes("+") || content.includes("-") || 
                             content.includes("*") || content.includes("/")) {
                      try {
                        // Check for type errors in expressions
                        if (content.includes("'") && (content.includes("+") || content.includes("-") || 
                            content.includes("*") || content.includes("/"))) {
                          if (content.includes("+")) {
                            // String concatenation is allowed
                            const parts = content.split("+").map(p => p.trim());
                            let allStrings = true;
                            for (const part of parts) {
                              if (!(part.startsWith("'") || part.startsWith('"'))) {
                                allStrings = false;
                              }
                            }
                            
                            if (!allStrings) {
                              error = true;
                              errorType = "type";
                              output = "Cannot perform arithmetic operations between string and non-string";
                              setErrorType("type");
                              break;
                            }
                          } else {
                            error = true;
                            errorType = "type";
                            output = "Cannot perform arithmetic operations on strings";
                            setErrorType("type");
                            break;
                          }
                        }
                        
                        const result = eval(content);
                        output += result + "\n";
                      } catch (e) {
                        error = true;
                        errorType = "runtime";
                        output = "Error evaluating expression: " + (e instanceof Error ? e.message : String(e));
                        setErrorType("runtime");
                        break;
                      }
                    } else {
                      output += "[Variable or expression output]\n";
                    }
                  }
                }
                else if (line.includes("def ") || line.includes("class ") || 
                         line.trim().startsWith("if ") || line.trim().startsWith("for ") || 
                         line.trim().startsWith("while ")) {
                  if (output.indexOf("[Code structure detected]") === -1) {
                    output += "[Code structure detected]\n";
                  }
                }
              }
  
              if (output.trim() === "") {
                output = "[No output]";
              }
              
              resolve({ output, error, errorType });
            } catch (error) {
              setErrorType("runtime");
              resolve({ 
                output: `Error executing Python code: ${error instanceof Error ? error.message : String(error)}`, 
                error: true,
                errorType: "runtime"
              });
            }
          }, 500);
        });
      },
      
      runSQL: (query: string): Promise<{ output: string; error: boolean; errorType?: "runtime" | "syntax" | "type" | "general" }> => {
        return new Promise((resolve) => {
          setTimeout(() => {
            try {
              let output = "";
              let error = false;
              let errorType: "runtime" | "syntax" | "type" | "general" = "general";
              
              // Basic SQL syntax validation
              const normalizedQuery = query.toLowerCase().trim();
              
              // Check for unclosed quotes
              const singleQuotes = (query.match(/'/g) || []).length;
              const doubleQuotes = (query.match(/"/g) || []).length;
              
              if (singleQuotes % 2 !== 0) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: Unclosed single quote";
                setErrorType("syntax");
                resolve({ output, error, errorType });
                return;
              }
              
              if (doubleQuotes % 2 !== 0) {
                error = true;
                errorType = "syntax";
                output = "Syntax error: Unclosed double quote";
                setErrorType("syntax");
                resolve({ output, error, errorType });
                return;
              }
              
              // Check for basic SQL syntax
              if (normalizedQuery.startsWith("select")) {
                if (!normalizedQuery.includes("from")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: SELECT statement must include FROM clause";
                  setErrorType("syntax");
                  resolve({ output, error, errorType });
                  return;
                }
                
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
                } else if (normalizedQuery.includes("where") && !normalizedQuery.includes("=") && 
                          !normalizedQuery.includes(">") && !normalizedQuery.includes("<") &&
                          !normalizedQuery.includes("like") && !normalizedQuery.includes("in")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: WHERE clause must include a condition";
                  setErrorType("syntax");
                } else {
                  output = "[Query executed - no results to display]";
                }
              } 
              else if (normalizedQuery.startsWith("insert")) {
                if (!normalizedQuery.includes("into") || !normalizedQuery.includes("values")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: INSERT statement must include INTO and VALUES clauses";
                  setErrorType("syntax");
                } else {
                  output = "1 row(s) affected.";
                }
              }
              else if (normalizedQuery.startsWith("update")) {
                if (!normalizedQuery.includes("set")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: UPDATE statement must include SET clause";
                  setErrorType("syntax");
                } else {
                  output = "2 row(s) affected.";
                }
              }
              else if (normalizedQuery.startsWith("delete")) {
                if (!normalizedQuery.includes("from")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: DELETE statement must include FROM clause";
                  setErrorType("syntax");
                } else {
                  output = "1 row(s) affected.";
                }
              }
              else if (normalizedQuery.includes("create table")) {
                if (!normalizedQuery.includes("(") || !normalizedQuery.includes(")")) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: CREATE TABLE statement must define columns in parentheses";
                  setErrorType("syntax");
                } else {
                  output = "Table created successfully.";
                }
              }
              else if (normalizedQuery.includes("drop table") || 
                      normalizedQuery.includes("drop database") ||
                      normalizedQuery.includes("truncate table")) {
                error = true;
                errorType = "runtime";
                output = "Error: Operation not permitted in practice environment";
                setErrorType("runtime");
              }
              else if (normalizedQuery.trim() === "") {
                output = "[No query provided]";
              }
              else {
                // Check if it's a valid SQL statement
                const validPrefixes = ["select", "insert", "update", "delete", "create", "alter", "drop"];
                const hasValidPrefix = validPrefixes.some(prefix => normalizedQuery.startsWith(prefix));
                
                if (!hasValidPrefix) {
                  error = true;
                  errorType = "syntax";
                  output = "Syntax error: Invalid SQL statement. SQL statements should begin with SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, or DROP.";
                  setErrorType("syntax");
                } else {
                  output = "Query executed successfully.";
                }
              }
              
              resolve({ output, error, errorType });
            } catch (error) {
              setErrorType("runtime");
              resolve({ 
                output: `Error executing SQL query: ${error instanceof Error ? error.message : String(error)}`, 
                error: true,
                errorType: "runtime" 
              });
            }
          }, 500);
        });
      }
    };
  };

  const renderLessonList = () => {
    if (activeTab === "custom") {
      return null;
    }
    
    const currentCourse = courses[activeTab as "python" | "sql"];
    
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">{currentCourse.title}</h2>
              <p className="text-muted-foreground">{currentCourse.description}</p>
            </div>
            <div className="flex items-center px-3 py-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
              <Zap className="h-4 w-4 mr-1" />
              <span className="font-medium">{userXP} XP</span>
            </div>
          </div>
          <Progress value={currentCourse.progress} className="h-2 w-full bg-gray-200 dark:bg-gray-700" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{currentCourse.completedLessons} completed</span>
            <span>{currentCourse.totalLessons} total lessons</span>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        {bookmarkedLessons.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-primary" /> Bookmarked Lessons
            </h3>
            <ScrollArea className="h-[150px] pr-4 mb-6">
              <div className="space-y-2">
                {currentCourse.lessons
                  .filter(lesson => bookmarkedLessons.includes(lesson.id))
                  .map((lesson) => {
                    const lessonIndex = currentCourse.lessons.findIndex(l => l.id === lesson.id);
                    return (
                      <Card 
                        key={`bookmark-${lesson.id}`} 
                        className={`cursor-pointer hover:border-primary/50 transition-all ${
                          selectedLesson === lessonIndex ? 'border-primary' : ''
                        }`}
                        onClick={() => handleSelectLesson(lessonIndex)}
                      >
                        <div className="p-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {lesson.completed && <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />}
                            <span className="text-sm font-medium">{lesson.title}</span>
                          </div>
                          <Badge variant="outline" className={`capitalize text-xs ${
                            lesson.level === 'beginner' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                              : lesson.level === 'intermediate'
                                ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                          }`}>
                            {lesson.level}
                          </Badge>
                        </div>
                      </Card>
                    );
                  })}
              </div>
            </ScrollArea>
          </div>
        )}
        
        <div className="space-y-4 mt-2">
          {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
            <div key={level} className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                {level === 'Beginner' 
                  ? <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Beginner</Badge> 
                  : level === 'Intermediate' 
                    ? <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">Intermediate</Badge>
                    : <Badge variant="outline" className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">Advanced</Badge>
                }
              </h3>
              
              <div className="space-y-2">
                {currentCourse.lessons
                  .filter(lesson => lesson.level === level.toLowerCase())
                  .map((lesson, idx) => {
                    const lessonIndex = currentCourse.lessons.findIndex(l => l.id === lesson.id);
                    const isBookmarked = bookmarkedLessons.includes(lesson.id);
                    
                    return (
                      <Card 
                        key={lesson.id} 
                        className={`cursor-pointer hover:border-primary/50 transition-all ${
                          selectedLesson === lessonIndex ? 'border-primary shadow-md' : ''
                        }`}
                      >
                        <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                          <div className="w-full" onClick={() => handleSelectLesson(lessonIndex)}>
                            <CardTitle className="text-base flex items-center gap-2">
                              {lesson.completed && <CheckCircle className="h-4 w-4 text-green-500" />}
                              {lesson.title}
                            </CardTitle>
                            <CardDescription>{lesson.shortDescription}</CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmark(lesson.id);
                              }}
                            >
                              <Bookmark 
                                className={`h-4 w-4 ${isBookmarked ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
                              />
                            </Button>
                            <Badge variant="outline" className="flex items-center">
                              <Zap className="h-3 w-3 mr-1 text-yellow-500" />
                              {getLevelXP(lesson.level)} XP
                            </Badge>
                            <ChevronRight 
                              className="h-5 w-5 text-muted-foreground" 
                              onClick={() => handleSelectLesson(lessonIndex)}
                            />
                          </div>
                        </CardHeader>
                      </Card>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderLessonContent = () => {
    if (activeTab === "custom") {
      return <CustomCurriculum />;
    }
    
    if (selectedLesson === null) {
      return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] space-y-4 text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground" />
          <h3 className="text-xl font-medium">Select a lesson to start learning</h3>
          <p className="text-muted-foreground max-w-md">
            Choose a lesson from the list on the left to view its content and practice coding exercises.
          </p>
        </div>
      );
    }

    const lesson = courses[activeTab as "python" | "sql"].lessons[selectedLesson];
    const isBookmarked = bookmarkedLessons.includes(lesson.id);

    return (
      <div className="space-y-8">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              {lesson.title}
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 ml-1"
                onClick={() => toggleBookmark(lesson.id)}
              >
                <Bookmark 
                  className={`h-4 w-4 ${isBookmarked ? 'fill-primary text-primary' : 'text-muted-foreground'}`} 
                />
              </Button>
            </h2>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={`capitalize ${
                lesson.level === 'beginner' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                  : lesson.level === 'intermediate'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {lesson.level}
              </Badge>
              <Badge variant="outline" className="flex items-center">
                <Zap className="h-3 w-3 mr-1 text-yellow-500" />
                {getLevelXP(lesson.level)} XP
              </Badge>
            </div>
          </div>
          <p className="text-muted-foreground">{lesson.description}</p>
        </div>

        <Card className="border-l-4 border-l-primary">
          <CardContent className="pt-6">
            <h3 className="text-lg font-semibold mb-4">Explanation</h3>
            <div className="prose dark:prose-invert max-w-none">
              <div dangerouslySetInnerHTML={{ __html: lesson.explanation }} />
            </div>
          </CardContent>
        </Card>

        {lesson.exampleCode && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Example</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-950 text-slate-50 p-4 rounded-md overflow-x-auto">
                <pre className="text-sm font-mono whitespace-pre-wrap">{lesson.exampleCode}</pre>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Practice Exercise</h3>
          <Card className="border border-muted">
            <CardContent className="pt-6">
              <p className="mb-6">{lesson.practiceQuestion}</p>
              
              {activeTab === "sql" && (
                <div className="mb-6">
                  <SQLSchema />
                </div>
              )}
              
              <div className="mt-6 space-y-4">
                <CodeEditor 
                  language={activeTab as "python" | "sql"} 
                  code={code} 
                  onChange={setCode} 
                  placeholder={`Write your ${activeTab === 'python' ? 'Python code' : 'SQL query'} here...`}
                />
                
                <div className="flex justify-between items-center">
                  {completedLesson && (
                    <div className="flex items-center text-green-600 dark:text-green-400">
                      <CheckCircle className="mr-2 h-5 w-5" />
                      Exercise completed!
                    </div>
                  )}
                  <div className="flex ml-auto">
                    <Button 
                      onClick={runCode} 
                      disabled={isRunning}
                      className={`px-4 py-2 ${completedLesson ? 'bg-green-600 hover:bg-green-700' : ''}`}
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
                  </div>
                </div>
                
                <OutputTerminal 
                  output={output} 
                  isLoading={isRunning} 
                  error={hasError} 
                  errorType={errorType}
                />
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="flex justify-between">
          <Button 
            variant="outline"
            disabled={selectedLesson <= 0}
            onClick={() => handleSelectLesson(selectedLesson - 1)}
          >
            Previous Lesson
          </Button>
          
          <Button 
            variant="outline"
            disabled={selectedLesson >= courses[activeTab as "python" | "sql"].lessons.length - 1}
            onClick={() => handleSelectLesson(selectedLesson + 1)}
          >
            Next Lesson
          </Button>
        </div>
      </div>
    );
  };

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
        
        <main className="flex-1 py-16 pt-28">
          <div className="container px-4 md:px-6 max-w-7xl">
            <div className="mb-8 space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">Learn to Code</h1>
              <p className="text-muted-foreground">
                Master SQL and Python with structured courses and hands-on practice
              </p>
            </div>
            
            <Tabs defaultValue={activeTab} onValueChange={handleTabChange} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="python" className="flex items-center gap-1">
                  <Code className="h-4 w-4" />
                  Python Course
                </TabsTrigger>
                <TabsTrigger value="sql" className="flex items-center gap-1">
                  <Database className="h-4 w-4" />
                  SQL Course
                </TabsTrigger>
                <TabsTrigger value="custom" className="flex items-center gap-1">
                  <PlusCircle className="h-4 w-4" />
                  Custom Curriculum
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="python" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4 xl:col-span-3">
                    <Card className="sticky top-28 h-[calc(100vh-200px)] overflow-hidden flex flex-col">
                      <CardHeader className="p-4 border-b">
                        <CardTitle className="text-lg flex items-center">
                          <Code className="h-4 w-4 mr-2" />
                          Python Curriculum
                        </CardTitle>
                      </CardHeader>
                      <ScrollArea className="flex-1 p-4">
                        {renderLessonList()}
                      </ScrollArea>
                    </Card>
                  </div>
                  <div className="lg:col-span-8 xl:col-span-9">
                    {renderLessonContent()}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="sql" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-4 xl:col-span-3">
                    <Card className="sticky top-28 h-[calc(100vh-200px)] overflow-hidden flex flex-col">
                      <CardHeader className="p-4 border-b">
                        <CardTitle className="text-lg flex items-center">
                          <Database className="h-4 w-4 mr-2" />
                          SQL Curriculum
                        </CardTitle>
                      </CardHeader>
                      <ScrollArea className="flex-1 p-4">
                        {renderLessonList()}
                      </ScrollArea>
                    </Card>
                  </div>
                  <div className="lg:col-span-8 xl:col-span-9">
                    {renderLessonContent()}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="custom" className="mt-0">
                <div className="grid grid-cols-1 gap-8">
                  {renderLessonContent()}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
        
        <Footer />
        
        {/* Certificate Dialog */}
        <CertificateDialog
          isOpen={showCertificate}
          onOpenChange={setShowCertificate}
          courseName={activeTab === "python" ? "Python" : "SQL"}
          difficulty={selectedLesson !== null ? courses[activeTab as "python" | "sql"].lessons[selectedLesson].level : "beginner"}
          courseType={activeTab as "python" | "sql"}
        />
      </div>
    </AuthGuard>
  );
};

export default Learn;
