import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Database, BookOpen, ChevronRight, Play, Trophy, CheckCircle, PlusCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeEditor from "@/components/CodeEditor";
import OutputTerminal from "@/components/OutputTerminal";
import { useToast } from "@/components/ui/use-toast";
import { courses } from "@/data/courses";
import { DarkModeProps } from "@/types/common";
import CustomCurriculum from "@/components/CustomCurriculum";

const Learn = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  const [activeTab, setActiveTab] = useState<"python" | "sql" | "custom">("python");
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [hasError, setHasError] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams();

  useState(() => {
    if (courseId) {
      if (courseId === "custom") {
        setActiveTab("custom");
      } else {
        setActiveTab(courseId as "python" | "sql");
      }
    }
    if (lessonId) {
      setSelectedLesson(parseInt(lessonId));
    }
  });

  const handleTabChange = (value: string) => {
    setActiveTab(value as "python" | "sql" | "custom");
    setSelectedLesson(null);
    if (value === "custom") {
      navigate("/learn/custom", { replace: true });
    } else {
      navigate(`/learn/${value}`, { replace: true });
    }
  };

  const handleSelectLesson = (lessonIndex: number) => {
    setSelectedLesson(lessonIndex);
    navigate(`/learn/${activeTab}/${lessonIndex + 1}`, { replace: true });
    const lesson = courses[activeTab as "python" | "sql"].lessons[lessonIndex];
    setCode(lesson.initialCode || "");
    setOutput("");
  };

  const runCode = async () => {
    if (!selectedLesson) return;
    
    setIsRunning(true);
    setOutput("");
    setHasError(false);
    
    try {
      const sandbox = createSandbox();
      const result = activeTab === "python" 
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

  const createSandbox = () => {
    return {
      runPython: (code: string): Promise<{ output: string; error: boolean }> => {
        return new Promise((resolve) => {
          setTimeout(() => {
            try {
              let output = "";
              const lines = code.split("\n");
              
              for (const line of lines) {
                if (line.trim().startsWith("print(")) {
                  const match = line.match(/print\((.*)\)/);
                  if (match && match[1]) {
                    let content = match[1].trim();
                    
                    if ((content.startsWith('"') && content.endsWith('"')) || 
                        (content.startsWith("'") && content.endsWith("'"))) {
                      output += content.substring(1, content.length - 1) + "\n";
                    } 
                    else if (!isNaN(Number(content))) {
                      output += content + "\n";
                    }
                    else if (content.includes("+") || content.includes("-") || 
                             content.includes("*") || content.includes("/")) {
                      try {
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
      
      runSQL: (query: string): Promise<{ output: string; error: boolean }> => {
        return new Promise((resolve) => {
          setTimeout(() => {
            try {
              let output = "";
              const normalizedQuery = query.toLowerCase().trim();
              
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
              else if (normalizedQuery.startsWith("insert")) {
                output = "1 row(s) affected.";
              }
              else if (normalizedQuery.startsWith("update")) {
                output = "2 row(s) affected.";
              }
              else if (normalizedQuery.startsWith("delete")) {
                output = "1 row(s) affected.";
              }
              else if (normalizedQuery.includes("create table")) {
                output = "Table created successfully.";
              }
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

  const renderLessonList = () => {
    if (activeTab === "custom") {
      return null;
    }
    
    const currentCourse = courses[activeTab as "python" | "sql"];
    
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{currentCourse.title}</h2>
          <p className="text-muted-foreground">{currentCourse.description}</p>
          <Progress value={currentCourse.progress} className="h-2 w-full" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{currentCourse.completedLessons} completed</span>
            <span>{currentCourse.totalLessons} total lessons</span>
          </div>
        </div>
        
        <div className="space-y-4 mt-8">
          {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
            <div key={level} className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                {level === 'Beginner' ? '🔰' : level === 'Intermediate' ? '🔷' : '🔶'} {level}
              </h3>
              
              <div className="space-y-2">
                {currentCourse.lessons
                  .filter(lesson => lesson.level === level.toLowerCase())
                  .map((lesson, idx) => {
                    const lessonIndex = currentCourse.lessons.findIndex(l => l.id === lesson.id);
                    return (
                      <Card 
                        key={lesson.id} 
                        className={`cursor-pointer hover:border-primary/50 transition-all ${
                          selectedLesson === lessonIndex ? 'border-primary' : ''
                        }`}
                        onClick={() => handleSelectLesson(lessonIndex)}
                      >
                        <CardHeader className="p-4 flex flex-row items-center justify-between space-y-0">
                          <div>
                            <CardTitle className="text-base flex items-center gap-2">
                              {lesson.completed && <CheckCircle className="h-4 w-4 text-green-500" />}
                              {lesson.title}
                            </CardTitle>
                            <CardDescription>{lesson.shortDescription}</CardDescription>
                          </div>
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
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

    return (
      <div className="space-y-8">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">{lesson.title}</h2>
            <Badge variant="outline">{lesson.level.charAt(0).toUpperCase() + lesson.level.slice(1)}</Badge>
          </div>
          <p className="text-muted-foreground">{lesson.description}</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Explanation</h3>
          <div className="prose dark:prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: lesson.explanation }} />
          </div>
        </div>

        {lesson.exampleCode && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Example</h3>
            <div className="bg-muted p-4 rounded-md">
              <pre className="text-sm font-mono whitespace-pre-wrap">{lesson.exampleCode}</pre>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Practice Exercise</h3>
          <p>{lesson.practiceQuestion}</p>
          
          <div className="mt-6 space-y-4">
            <CodeEditor 
              language={activeTab} 
              code={code} 
              onChange={setCode} 
              placeholder={`Write your ${activeTab === 'python' ? 'Python code' : 'SQL query'} here...`}
            />
            
            <div className="flex justify-end">
              <Button 
                onClick={runCode} 
                disabled={isRunning}
                className="px-4 py-2"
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
            
            <OutputTerminal output={output} isLoading={isRunning} error={hasError} />
          </div>
        </div>
      </div>
    );
  };

  return (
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
                <div className="lg:col-span-4 xl:col-span-3 space-y-6">
                  {renderLessonList()}
                </div>
                <div className="lg:col-span-8 xl:col-span-9">
                  {renderLessonContent()}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="sql" className="mt-0">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 xl:col-span-3 space-y-6">
                  {renderLessonList()}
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
    </div>
  );
};

export default Learn;
