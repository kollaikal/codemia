
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { PlusCircle, Save, X, FileSymlink, Download, CheckCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { getUserSubscriptionStatus } from "@/lib/utils";
import html2canvas from 'html2canvas';

interface TopicItem {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  selected: boolean;
}

const topics: TopicItem[] = [
  // Python topics
  { id: 'py1', title: 'Python Basics', description: 'Variables, data types, and basic operations', level: 'beginner', selected: false },
  { id: 'py2', title: 'Control Structures', description: 'Conditionals and loops in Python', level: 'beginner', selected: false },
  { id: 'py3', title: 'Functions & Modules', description: 'Creating and using functions and modules', level: 'beginner', selected: false },
  { id: 'py4', title: 'Data Structures', description: 'Lists, dictionaries, sets, and tuples', level: 'intermediate', selected: false },
  { id: 'py5', title: 'File Handling', description: 'Reading and writing files in Python', level: 'intermediate', selected: false },
  { id: 'py6', title: 'OOP Concepts', description: 'Classes, objects, inheritance, and polymorphism', level: 'intermediate', selected: false },
  { id: 'py7', title: 'Error Handling', description: 'Try-except blocks and exception handling', level: 'intermediate', selected: false },
  { id: 'py8', title: 'Data Analysis with Pandas', description: 'Using Pandas for data manipulation', level: 'advanced', selected: false },
  { id: 'py9', title: 'Data Visualization', description: 'Creating charts and graphs with matplotlib', level: 'advanced', selected: false },
  { id: 'py10', title: 'Machine Learning Basics', description: 'Introduction to ML with scikit-learn', level: 'advanced', selected: false },
  { id: 'py11', title: 'Web Scraping', description: 'Extracting data from websites with BeautifulSoup', level: 'advanced', selected: false },
  { id: 'py12', title: 'API Integration', description: 'Working with RESTful APIs in Python', level: 'advanced', selected: false },
  
  // SQL topics
  { id: 'sql1', title: 'SQL Basics', description: 'SELECT statements and basic queries', level: 'beginner', selected: false },
  { id: 'sql2', title: 'Filtering Data', description: 'WHERE clauses and conditional logic', level: 'beginner', selected: false },
  { id: 'sql3', title: 'Joining Tables', description: 'INNER, LEFT, RIGHT, and FULL joins', level: 'beginner', selected: false },
  { id: 'sql4', title: 'Aggregation', description: 'GROUP BY and aggregate functions', level: 'intermediate', selected: false },
  { id: 'sql5', title: 'Subqueries', description: 'Nested queries and derived tables', level: 'intermediate', selected: false },
  { id: 'sql6', title: 'Database Design', description: 'Creating tables and defining relationships', level: 'intermediate', selected: false },
  { id: 'sql7', title: 'Indexes', description: 'Creating and using indexes for performance', level: 'intermediate', selected: false },
  { id: 'sql8', title: 'Window Functions', description: 'ROW_NUMBER, RANK, and other analytic functions', level: 'advanced', selected: false },
  { id: 'sql9', title: 'CTEs and Recursion', description: 'Common Table Expressions and recursive queries', level: 'advanced', selected: false },
  { id: 'sql10', title: 'Performance Optimization', description: 'Query tuning and execution plans', level: 'advanced', selected: false },
  { id: 'sql11', title: 'Transactions', description: 'ACID properties and transaction management', level: 'advanced', selected: false },
  { id: 'sql12', title: 'Advanced Data Operations', description: 'PIVOT, UNPIVOT, and complex data transformations', level: 'advanced', selected: false },
];

const levelColors = {
  beginner: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  advanced: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

const CustomCurriculum = () => {
  const [selectedTopics, setSelectedTopics] = useState<TopicItem[]>([]);
  const [availableTopics, setAvailableTopics] = useState<TopicItem[]>(topics);
  const [curriculumName, setCurriculumName] = useState<string>('');
  const [curriculumDescription, setCurriculumDescription] = useState<string>('');
  const [language, setLanguage] = useState<string>('python');
  const [level, setLevel] = useState<string>('beginner');
  const [isPremium, setIsPremium] = useState(false);
  const [savedCurriculums, setSavedCurriculums] = useState<any[]>([]);
  const [showPremiumAlert, setShowPremiumAlert] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [downloadingPDF, setDownloadingPDF] = useState(false);
  const { toast } = useToast();

  // Get Premium status on component mount
  useEffect(() => {
    const subscriptionStatus = getUserSubscriptionStatus();
    setIsPremium(subscriptionStatus === 'premium');
    
    // Load saved curriculums from localStorage
    const saved = localStorage.getItem('codemia_curriculums');
    if (saved) {
      try {
        setSavedCurriculums(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading saved curriculums:', e);
      }
    }
  }, []);

  const handleTopicSelect = (topic: TopicItem) => {
    // If user has reached the limit of 3 topics for free users and is selecting a new one
    if (!isPremium && !topic.selected && selectedTopics.length >= 3) {
      setShowPremiumAlert(true);
      return;
    }

    const updatedAvailableTopics = availableTopics.map(t => 
      t.id === topic.id ? { ...t, selected: !t.selected } : t
    );
    setAvailableTopics(updatedAvailableTopics);
    
    const newSelectedTopics = updatedAvailableTopics
      .filter(t => t.selected)
      .map(t => ({ ...t }));
    
    setSelectedTopics(newSelectedTopics);
  };

  const handleRemoveTopic = (topicId: string) => {
    setSelectedTopics(selectedTopics.filter(t => t.id !== topicId));
    
    setAvailableTopics(availableTopics.map(t => 
      t.id === topicId ? { ...t, selected: false } : t
    ));
  };

  const handleSaveCurriculum = () => {
    if (!curriculumName.trim()) {
      toast({
        title: "Curriculum name required",
        description: "Please provide a name for your curriculum",
        variant: "destructive",
      });
      return;
    }

    if (selectedTopics.length === 0) {
      toast({
        title: "No topics selected",
        description: "Please select at least one topic for your curriculum",
        variant: "destructive",
      });
      return;
    }

    // Create curriculum object
    const curriculum = {
      id: Date.now().toString(),
      name: curriculumName,
      description: curriculumDescription,
      language,
      level,
      topics: selectedTopics.map(({ id, title, description, level }) => ({ 
        id, title, description, level 
      })),
      createdAt: new Date().toISOString(),
    };

    // Save to local storage
    const updatedCurriculums = [...savedCurriculums, curriculum];
    setSavedCurriculums(updatedCurriculums);
    localStorage.setItem('codemia_curriculums', JSON.stringify(updatedCurriculums));
    
    toast({
      title: "Curriculum saved",
      description: `Your ${curriculumName} curriculum has been created successfully!`,
    });
    
    setShowSuccessMessage(true);
    
    // Reset form after 1 second
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };
  
  const handleExportPDF = async () => {
    if (!isPremium) {
      setShowPremiumAlert(true);
      return;
    }
    
    try {
      setDownloadingPDF(true);
      
      // Get the curriculum preview element
      const element = document.getElementById('curriculum-preview');
      if (!element) {
        throw new Error('Preview element not found');
      }
      
      // Take a screenshot using html2canvas
      const canvas = await html2canvas(element, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
      });
      
      // Convert the canvas to a data URL and create a download link
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${curriculumName || 'curriculum'}_overview.png`;
      link.click();
      
      toast({
        title: "Overview Exported",
        description: "Your curriculum overview has been exported successfully!",
      });
    } catch (error) {
      console.error('Error exporting PDF:', error);
      toast({
        title: "Export Failed",
        description: "There was an error exporting your curriculum overview.",
        variant: "destructive",
      });
    } finally {
      setDownloadingPDF(false);
    }
  };

  const filteredTopics = availableTopics.filter(topic => 
    (language === 'all' || (language === 'python' && topic.id.startsWith('py'))) &&
    (level === 'all' || topic.level === level)
  );

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Create Custom Curriculum</h2>
        <p className="text-muted-foreground">
          Build your own learning path by selecting topics that interest you the most
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Details</CardTitle>
              <CardDescription>Define your custom learning path</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="curriculum-name" className="text-sm font-medium">
                  Curriculum Name
                </label>
                <Input 
                  id="curriculum-name" 
                  placeholder="e.g., My Python Data Science Path" 
                  value={curriculumName}
                  onChange={(e) => setCurriculumName(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="curriculum-description" className="text-sm font-medium">
                  Description
                </label>
                <Textarea 
                  id="curriculum-description" 
                  placeholder="Describe your learning goals..."
                  rows={3}
                  value={curriculumDescription}
                  onChange={(e) => setCurriculumDescription(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="language" className="text-sm font-medium">
                    Language
                  </label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger id="language">
                      <SelectValue placeholder="Select a language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Languages</SelectLabel>
                        <SelectItem value="all">All Languages</SelectItem>
                        <SelectItem value="python">Python</SelectItem>
                        <SelectItem value="typescript">TypeScript</SelectItem>
                        <SelectItem value="c">C Programming</SelectItem>
                        <SelectItem value="cpp">C++</SelectItem>
                        <SelectItem value="dsa">Data Structures & Algorithms</SelectItem>
                        <SelectItem value="systemDesign">System Design</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="level" className="text-sm font-medium">
                    Difficulty Level
                  </label>
                  <Select value={level} onValueChange={setLevel}>
                    <SelectTrigger id="level">
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Difficulty</SelectLabel>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>Available Topics</CardTitle>
                <CardDescription>Select topics to add to your curriculum</CardDescription>
              </div>
              {!isPremium && (
                <Badge variant="outline" className="ml-auto">
                  Free: {selectedTopics.length}/3 topics selected
                </Badge>
              )}
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-2">
                  {filteredTopics.map(topic => (
                    <div 
                      key={topic.id} 
                      className={`flex items-start space-x-3 p-3 rounded-md border ${
                        topic.selected ? 'border-primary bg-primary/5' : 'border-border'
                      } transition-all hover:border-primary/50 cursor-pointer`}
                      onClick={() => handleTopicSelect(topic)}
                    >
                      <Checkbox 
                        checked={topic.selected} 
                        onCheckedChange={() => handleTopicSelect(topic)}
                      />
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{topic.title}</h4>
                          <Badge variant="outline" className={`capitalize ${levelColors[topic.level]}`}>
                            {topic.level}
                          </Badge>
                          <Badge variant="outline" className="capitalize">
                            {topic.id.startsWith('py') ? 'Python' : 
                             topic.id.startsWith('ts') ? 'TypeScript' :
                             topic.id.startsWith('c_') ? 'C' :
                             topic.id.startsWith('cpp') ? 'C++' :
                             topic.id.startsWith('dsa') ? 'DSA' :
                             topic.id.startsWith('sys') ? 'System Design' : 'General'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{topic.description}</p>
                      </div>
                    </div>
                  ))}
                  
                  {filteredTopics.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No topics match your filter criteria
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div>
                <CardTitle>Selected Topics ({selectedTopics.length})</CardTitle>
                <CardDescription>Topics included in your curriculum</CardDescription>
              </div>
              {showSuccessMessage && (
                <div className="flex items-center text-green-600 dark:text-green-400">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  <span className="text-sm font-medium">Saved successfully</span>
                </div>
              )}
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[300px] pr-4">
                <div className="space-y-2">
                  {selectedTopics.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      No topics selected yet. Select topics from the available list.
                    </div>
                  )}
                  
                  {selectedTopics.map((topic, index) => (
                    <div 
                      key={topic.id} 
                      className="flex items-start justify-between p-3 rounded-md border border-border group hover:border-primary/20"
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium">
                          {index + 1}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-medium">{topic.title}</h4>
                            <Badge variant="outline" className={`capitalize ${levelColors[topic.level]}`}>
                              {topic.level}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => handleRemoveTopic(topic.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button 
                variant="outline"
                size="sm"
                disabled={selectedTopics.length === 0}
                onClick={() => {
                  setSelectedTopics([]);
                  setAvailableTopics(availableTopics.map(t => ({ ...t, selected: false })));
                }}
              >
                Clear All
              </Button>
              <Button onClick={handleSaveCurriculum} disabled={selectedTopics.length === 0 || !curriculumName.trim()}>
                <Save className="mr-2 h-4 w-4" />
                Save Curriculum
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Curriculum Preview</CardTitle>
              <CardDescription>How your curriculum will appear</CardDescription>
            </CardHeader>
            <CardContent>
              {curriculumName ? (
                <div id="curriculum-preview" className="space-y-3 p-4 border rounded-md">
                  <h3 className="text-lg font-semibold">{curriculumName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {curriculumDescription || "No description provided"}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="secondary">
                      {language === 'all' ? 'Python & SQL' : language === 'python' ? 'Python' : 'SQL'}
                    </Badge>
                    <Badge variant="secondary" className="capitalize">
                      {level === 'all' ? 'All Levels' : level}
                    </Badge>
                    <Badge variant="secondary">
                      {selectedTopics.length} Topics
                    </Badge>
                  </div>
                  
                  {selectedTopics.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <h4 className="text-sm font-medium">Topics:</h4>
                      <ul className="space-y-1 text-sm">
                        {selectedTopics.map((topic, index) => (
                          <li key={topic.id} className="flex items-center">
                            <span className="mr-2">{index + 1}.</span>
                            <span>{topic.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  Enter curriculum details to see preview
                </div>
              )}
            </CardContent>
            <CardFooter>
              <Button 
                variant="outline" 
                className="w-full" 
                disabled={selectedTopics.length === 0 || !curriculumName.trim() || downloadingPDF}
                onClick={handleExportPDF}
              >
                {downloadingPDF ? (
                  <>Generating...</>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Export Overview
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
          
          {savedCurriculums.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Saved Curriculums</CardTitle>
                <CardDescription>Your previously created learning paths</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[200px] pr-4">
                  <div className="space-y-2">
                    {savedCurriculums.map((curriculum) => (
                      <div 
                        key={curriculum.id} 
                        className="p-3 rounded-md border border-border hover:border-primary/20 cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{curriculum.name}</h4>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">
                              {curriculum.language === 'all' ? 'Python & SQL' : curriculum.language}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {curriculum.topics.length} topics
                            </Badge>
                          </div>
                        </div>
                        {curriculum.description && (
                          <p className="text-sm text-muted-foreground mt-1">{curriculum.description}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Premium Alert Dialog */}
      <AlertDialog open={showPremiumAlert} onOpenChange={setShowPremiumAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Premium Feature</AlertDialogTitle>
            <AlertDialogDescription>
              Free accounts are limited to 3 topics per curriculum. Upgrade to Premium for unlimited topics and additional features.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => window.location.href = '/pricing'}>
              View Premium Plans
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default CustomCurriculum;
