import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Code, 
  Brain, 
  PlayCircle, 
  CheckCircle2, 
  Lightbulb,
  ArrowRight,
  Sparkles 
} from 'lucide-react';
import CodeEditor from '@/components/CodeEditor';
import { cn } from '@/lib/utils';

// Map AI-generated language names to supported CodeEditor languages
const mapLanguage = (language?: string): "python" | "typescript" | "c" | "cpp" | "javascript" => {
  if (!language) return 'python';
  
  const lang = language.toLowerCase();
  if (lang.includes('javascript') || lang.includes('js')) return 'javascript';
  if (lang.includes('typescript') || lang.includes('ts')) return 'typescript';
  if (lang.includes('c++') || lang.includes('cpp')) return 'cpp';
  if (lang.includes('c') && !lang.includes('++')) return 'c';
  // Default to python for any other language
  return 'python';
};

interface LessonSection {
  type: string;
  title: string;
  content: string;
  keyPoints?: string[];
  code?: string;
  language?: string;
  explanation?: string;
  challenge?: string;
  starterCode?: string;
  hints?: string[];
  solution?: string;
  questions?: Array<{
    question: string;
    options: string[];
    correct: number;
    explanation: string;
  }>;
}

interface InteractiveLessonStepProps {
  section: LessonSection;
  stepNumber: number;
  totalSteps: number;
  onComplete: () => void;
  isCompleted: boolean;
}

const InteractiveLessonStep: React.FC<InteractiveLessonStepProps> = ({
  section,
  stepNumber,
  totalSteps,
  onComplete,
  isCompleted
}) => {
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [userCode, setUserCode] = useState(section.starterCode || '');
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const getStepIcon = () => {
    switch (section.type) {
      case 'introduction': return <Sparkles className="h-5 w-5 text-blue-500" />;
      case 'concept': return <BookOpen className="h-5 w-5 text-green-500" />;
      case 'example': return <Code className="h-5 w-5 text-purple-500" />;
      case 'interactive': return <PlayCircle className="h-5 w-5 text-orange-500" />;
      case 'quiz': return <Brain className="h-5 w-5 text-pink-500" />;
      case 'summary': return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
      default: return <BookOpen className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStepColor = () => {
    switch (section.type) {
      case 'introduction': return 'border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/20';
      case 'concept': return 'border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/20';
      case 'example': return 'border-purple-200 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-950/20';
      case 'interactive': return 'border-orange-200 bg-orange-50/50 dark:border-orange-800 dark:bg-orange-950/20';
      case 'quiz': return 'border-pink-200 bg-pink-50/50 dark:border-pink-800 dark:bg-pink-950/20';
      case 'summary': return 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20';
      default: return 'border-gray-200 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-950/20';
    }
  };

  const handleQuizSubmit = () => {
    setShowResults(true);
    // Check if all answers are correct
    const allCorrect = section.questions?.every((q, idx) => selectedAnswers[idx] === q.correct);
    if (allCorrect) {
      setTimeout(onComplete, 1500);
    }
  };

  const renderContent = () => {
    switch (section.type) {
      case 'introduction':
      case 'concept':
      case 'summary':
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            {section.keyPoints && (
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Key Points:</h4>
                <ul className="space-y-2">
                  {section.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );

      case 'example':
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            {section.code && (
              <div className="space-y-3">
                <CodeEditor
                  defaultValue={section.code}
                  language={mapLanguage(section.language)}
                  readOnly={true}
                  height="200px"
                />
                {section.explanation && (
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm text-muted-foreground">{section.explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );

      case 'interactive':
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            {section.challenge && (
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-950/20 dark:to-yellow-950/20 p-4 rounded-lg border border-orange-200 dark:border-orange-800">
                <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">🎯 Your Challenge:</h4>
                <p className="text-orange-800 dark:text-orange-200 text-sm">{section.challenge}</p>
              </div>
            )}
            
            <CodeEditor
              defaultValue={userCode}
              language={mapLanguage(section.language)}
              onChange={(value) => setUserCode(value || '')}
              height="250px"
            />
            
            <div className="flex flex-wrap gap-2">
              {section.hints && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowHints(!showHints)}
                  className="text-xs"
                >
                  <Lightbulb className="h-3 w-3 mr-1" />
                  {showHints ? 'Hide Hints' : 'Show Hints'}
                </Button>
              )}
              {section.solution && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSolution(!showSolution)}
                  className="text-xs"
                >
                  <Code className="h-3 w-3 mr-1" />
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </Button>
              )}
            </div>
            
            {showHints && section.hints && (
              <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-md border border-blue-200 dark:border-blue-800">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">💡 Hints:</h4>
                <ul className="space-y-1">
                  {section.hints.map((hint, idx) => (
                    <li key={idx} className="text-sm text-blue-800 dark:text-blue-200">
                      {idx + 1}. {hint}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {showSolution && section.solution && (
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Solution:</h4>
                <CodeEditor
                  defaultValue={section.solution}
                  language={mapLanguage(section.language)}
                  readOnly={true}
                  height="150px"
                />
              </div>
            )}
          </div>
        );

      case 'quiz':
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            {section.questions?.map((question, qIdx) => (
              <div key={qIdx} className="space-y-3">
                <h4 className="font-medium">{question.question}</h4>
                <div className="space-y-2">
                  {question.options.map((option, oIdx) => {
                    const isSelected = selectedAnswers[qIdx] === oIdx;
                    const isCorrect = oIdx === question.correct;
                    const showResult = showResults;
                    
                    return (
                      <button
                        key={oIdx}
                        onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                        disabled={showResults}
                        className={cn(
                          "w-full text-left p-3 rounded-lg border transition-all",
                          "hover:border-primary hover:bg-primary/5",
                          isSelected && !showResult && "border-primary bg-primary/10",
                          showResult && isCorrect && "border-green-500 bg-green-50 dark:bg-green-950/20",
                          showResult && isSelected && !isCorrect && "border-red-500 bg-red-50 dark:bg-red-950/20"
                        )}
                      >
                        <span className="text-sm">{option}</span>
                      </button>
                    );
                  })}
                </div>
                {showResults && (
                  <div className="bg-muted/50 p-3 rounded-md">
                    <p className="text-sm text-muted-foreground">{question.explanation}</p>
                  </div>
                )}
              </div>
            ))}
            
            {!showResults && Object.keys(selectedAnswers).length === section.questions?.length && (
              <Button onClick={handleQuizSubmit} className="w-full">
                Check Answers
              </Button>
            )}
          </div>
        );

      default:
        return <p className="text-muted-foreground">{section.content}</p>;
    }
  };

  return (
    <Card className={cn("animate-fade-in", getStepColor())}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getStepIcon()}
            <div>
              <CardTitle className="text-lg font-semibold">{section.title}</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">
                Step {stepNumber} of {totalSteps}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {section.type.charAt(0).toUpperCase() + section.type.slice(1)}
            </Badge>
            {isCompleted && (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {renderContent()}
        
        {!isCompleted && section.type !== 'quiz' && (
          <div className="flex justify-end pt-4">
            <Button onClick={onComplete} className="group">
              Continue
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default InteractiveLessonStep;