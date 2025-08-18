import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Play, Save, Download, Cpu, Database, BarChart3, Globe } from 'lucide-react';
import CodeEditor from './CodeEditor';
import OutputTerminal from './OutputTerminal';
import AIFeedbackIntegration from '@/components/enhanced/AIFeedbackIntegration';
import RealTimeTutor from '@/components/enhanced/RealTimeTutor';

interface IDEEnvironmentProps {
  language: 'python' | 'typescript' | 'c' | 'cpp' | 'javascript';
  initialCode?: string;
  lesson?: any;
}

const IDEEnvironment: React.FC<IDEEnvironmentProps> = ({ 
  language, 
  initialCode = '', 
  lesson 
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [hasError, setHasError] = useState(false);

  const getLanguageConfig = () => {
    switch (language) {
      case 'python':
        return {
          icon: <Cpu className="h-4 w-4" />,
          placeholder: '# Python code editor\nprint("Hello, Python!")',
          features: ['Data Analysis', 'Machine Learning', 'Web Development', 'Automation']
        };
      case 'typescript':
        return {
          icon: <Globe className="h-4 w-4" />,
          placeholder: '// TypeScript development\ninterface User {\n  name: string;\n  age: number;\n}\n\nconst user: User = { name: "Alice", age: 30 };',
          features: ['Web Applications', 'Type Safety', 'API Development', 'Frontend/Backend']
        };
      case 'c':
        return {
          icon: <Cpu className="h-4 w-4" />,
          placeholder: '#include <stdio.h>\n\nint main() {\n    printf("Hello, C!");\n    return 0;\n}',
          features: ['System Programming', 'Memory Management', 'Performance', 'Embedded Systems']
        };
      case 'cpp':
        return {
          icon: <Cpu className="h-4 w-4" />,
          placeholder: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, C++!" << std::endl;\n    return 0;\n}',
          features: ['OOP', 'Game Development', 'System Programming', 'Performance']
        };
      case 'javascript':
        return {
          icon: <Globe className="h-4 w-4" />,
          placeholder: '// JavaScript development\nconst message = "Hello, JavaScript!";\nconsole.log(message);',
          features: ['Web Development', 'Node.js', 'React', 'Full-Stack']
        };
      default:
        return {
          icon: <Cpu className="h-4 w-4" />,
          placeholder: '// Code editor',
          features: []
        };
    }
  };

  const config = getLanguageConfig();

  const handleRunCode = async () => {
    setIsRunning(true);
    setHasError(false);
    
    try {
      // Simulate code execution - in real implementation, this would connect to AI API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (language === 'python') {
        if (code.includes('print(')) {
          const match = code.match(/print\(['"](.*?)['"]\)/);
          setOutput(match ? match[1] : 'Hello, Python!');
        } else {
          setOutput('Code executed successfully');
        }
      } else if (language === 'typescript') {
        setOutput('TypeScript compiled successfully');
      } else if (language === 'c') {
        setOutput('C program compiled and executed');
      } else if (language === 'cpp') {
        setOutput('C++ program compiled and executed');
      } else if (language === 'javascript') {
        setOutput('JavaScript executed successfully');
      }
    } catch (error) {
      setHasError(true);
      setOutput('Error: ' + (error as Error).message);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="w-full space-y-4">
      <Card className="border-0 shadow-lg bg-gradient-to-br from-card to-card/80">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            {config.icon}
            {language.toUpperCase()} IDE Environment
          </CardTitle>
          <div className="flex flex-wrap gap-2 mt-2">
            {config.features.map((feature, index) => (
              <span key={index} className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                {feature}
              </span>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="editor" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="editor">Code Editor</TabsTrigger>
              <TabsTrigger value="output">Output & Results</TabsTrigger>
            </TabsList>
            
            <TabsContent value="editor" className="space-y-4">
              <div className="relative">
                <CodeEditor
                  language={language === 'c' ? 'python' : language === 'cpp' ? 'python' : language}
                  code={code}
                  onChange={setCode}
                  placeholder={config.placeholder}
                  height="400px"
                  onRun={handleRunCode}
                />
              </div>
              
              <div className="flex gap-2">
                <Button onClick={handleRunCode} disabled={isRunning} className="gap-2">
                  <Play className="h-4 w-4" />
                  {isRunning ? 'Running...' : 'Run Code'}
                </Button>
                <Button variant="outline" className="gap-2">
                  <Save className="h-4 w-4" />
                  Save
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="output" className="space-y-4">
              <OutputTerminal
                output={output}
                isRunning={isRunning}
                hasError={hasError}
                language={language === 'c' ? 'python' : language === 'cpp' ? 'python' : language}
                height="400px"
              />
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <AIFeedbackIntegration
                  code={code}
                  language={language}
                  lessonId={lesson?.id}
                />
                <RealTimeTutor
                  code={code}
                  language={language}
                  lessonId={lesson?.id}
                  onEngagementIncrease={() => console.log('User engaged!')}
                />
              </div>
              
              {lesson && (
                <Card className="bg-muted/20">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-2">Lesson Context</h4>
                    <p className="text-sm text-muted-foreground">{lesson.description}</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default IDEEnvironment;