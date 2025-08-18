import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Play, Save, Download, Cpu, Database, BarChart3, Globe } from 'lucide-react';
import CodeEditor from './CodeEditor';
import OutputTerminal from './OutputTerminal';
import AIFeedbackIntegration from '@/components/enhanced/AIFeedbackIntegration';

interface IDEEnvironmentProps {
  language: 'python' | 'sql' | 'r' | 'typescript';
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
      case 'sql':
        return {
          icon: <Database className="h-4 w-4" />,
          placeholder: '-- SQL query editor\nSELECT * FROM users LIMIT 10;',
          features: ['Database Queries', 'Data Manipulation', 'Analytics', 'Reporting']
        };
      case 'r':
        return {
          icon: <BarChart3 className="h-4 w-4" />,
          placeholder: '# R programming environment\ndata <- c(1, 2, 3, 4, 5)\nmean(data)',
          features: ['Statistical Analysis', 'Data Visualization', 'Research', 'Modeling']
        };
      case 'typescript':
        return {
          icon: <Globe className="h-4 w-4" />,
          placeholder: '// TypeScript development\ninterface User {\n  name: string;\n  age: number;\n}\n\nconst user: User = { name: "Alice", age: 30 };',
          features: ['Web Applications', 'Type Safety', 'API Development', 'Frontend/Backend']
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
      } else if (language === 'sql') {
        setOutput('Query executed: 3 rows returned');
      } else if (language === 'r') {
        setOutput('[1] 3.0');
      } else if (language === 'typescript') {
        setOutput('Compiled successfully');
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
                  language={language === 'r' ? 'python' : language === 'typescript' ? 'python' : language}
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
                language={language === 'r' ? 'python' : language === 'typescript' ? 'python' : language}
                height="400px"
              />
              
              <AIFeedbackIntegration
                code={code}
                language={language}
                lessonId={lesson?.id}
              />
              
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