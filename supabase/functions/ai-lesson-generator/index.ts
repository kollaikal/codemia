import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, level = 'beginner', learningObjectives = [], userProgress = {} } = await req.json();

    if (!topic) {
      throw new Error('Topic is required');
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API key not configured');
    }

    console.log('Generating AI lesson for:', { topic, level });

    const prompt = constructLessonPrompt(topic, level, learningObjectives, userProgress);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": Deno.env.get('SUPABASE_URL') || '',
        "X-Title": "CodeLearn AI Lesson Generator",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-flash-1.5",
        messages: [
          {
            role: "system",
            content: `You are an expert programming instructor specializing in creating engaging, structured lessons for beginners. Your lessons should be:
            
            1. CRYSTAL CLEAR: Use simple language and break down complex concepts
            2. PROGRESSIVE: Build from simple to complex step-by-step
            3. INTERACTIVE: Include hands-on exercises and real examples
            4. ENCOURAGING: Maintain a supportive, positive tone
            5. PRACTICAL: Focus on real-world applications and use cases
            
            Always respond with valid JSON containing the lesson structure.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const lessonContent = data.choices?.[0]?.message?.content?.trim() || "";

    if (!lessonContent) {
      throw new Error('No lesson content generated');
    }

    // Parse the JSON response
    let lesson;
    try {
      lesson = JSON.parse(lessonContent);
    } catch (parseError) {
      console.error('Failed to parse lesson JSON:', parseError);
      // Fallback to basic lesson structure
      lesson = createFallbackLesson(topic, level);
    }

    console.log('AI lesson generated successfully');

    return new Response(
      JSON.stringify({
        lesson,
        generatedAt: new Date().toISOString(),
        model: 'google/gemini-flash-1.5'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('Error in ai-lesson-generator:', error.message);
    const fallbackLesson = createFallbackLesson(
      req.json().then(body => body.topic).catch(() => 'Programming Basics'),
      req.json().then(body => body.level).catch(() => 'beginner')
    );
    
    return new Response(
      JSON.stringify({ 
        lesson: fallbackLesson,
        error: 'Generated fallback lesson due to API error',
        generatedAt: new Date().toISOString()
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );
  }
});

function constructLessonPrompt(topic: string, level: string, objectives: string[], userProgress: any): string {
  return `Create a comprehensive, beginner-friendly programming lesson about "${topic}" at ${level} level.

${objectives.length > 0 ? `Learning Objectives: ${objectives.join(', ')}` : ''}

Please generate a JSON response with this exact structure:
{
  "title": "Engaging lesson title",
  "description": "Brief, motivating description",
  "level": "${level}",
  "estimatedTime": "15-30 minutes",
  "category": "Programming category",
  "xp": 50,
  "sections": [
    {
      "type": "introduction",
      "title": "What You'll Learn",
      "content": "Motivating introduction with clear learning outcomes"
    },
    {
      "type": "concept",
      "title": "Core Concept",
      "content": "Clear explanation with analogies and real-world examples",
      "keyPoints": ["Point 1", "Point 2", "Point 3"]
    },
    {
      "type": "example",
      "title": "Live Example",
      "content": "Step-by-step walkthrough",
      "code": "# Well-commented code example\nprint('Hello, World!')",
      "language": "python",
      "explanation": "Line by line explanation of what the code does"
    },
    {
      "type": "interactive",
      "title": "Try It Yourself",
      "content": "Guided practice exercise",
      "challenge": "Specific task for student to complete",
      "starterCode": "# Your code here\n",
      "hints": ["Helpful hint 1", "Helpful hint 2"],
      "solution": "# Complete solution with comments"
    },
    {
      "type": "quiz",
      "title": "Quick Check",
      "questions": [
        {
          "question": "What does this code do?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correct": 0,
          "explanation": "Why this answer is correct"
        }
      ]
    },
    {
      "type": "summary",
      "title": "What You Learned",
      "content": "Recap of key concepts",
      "nextSteps": ["What to learn next", "Practice suggestions"]
    }
  ],
  "practiceExercises": [
    {
      "title": "Exercise 1",
      "description": "Apply what you learned",
      "difficulty": "easy",
      "starterCode": "# Complete this exercise\n",
      "solution": "# Solution code",
      "hints": ["Hint 1", "Hint 2"]
    }
  ],
  "resources": [
    {
      "title": "Official Documentation",
      "url": "https://docs.python.org",
      "description": "Comprehensive reference"
    }
  ]
}

Make the lesson engaging, encouraging, and perfectly suited for someone learning programming for the first time. Use analogies, real-world examples, and maintain an encouraging tone throughout.`;
}

function createFallbackLesson(topic: string, level: string) {
  return {
    title: `Introduction to ${topic}`,
    description: `Learn the fundamentals of ${topic} with hands-on examples`,
    level: level,
    estimatedTime: "20-30 minutes",
    category: "Programming",
    xp: 50,
    sections: [
      {
        type: "introduction",
        title: "Welcome to Your Learning Journey!",
        content: `Ready to dive into ${topic}? This lesson will guide you step-by-step through the essentials. By the end, you'll have a solid foundation and the confidence to tackle real projects!`
      },
      {
        type: "concept",
        title: "Understanding the Basics",
        content: `${topic} is a fundamental concept in programming. Think of it like learning to cook - you start with basic ingredients and techniques, then combine them to create amazing dishes!`,
        keyPoints: [
          "Start with simple concepts",
          "Practice with real examples", 
          "Build your confidence gradually"
        ]
      },
      {
        type: "example",
        title: "Your First Example",
        content: "Let's see this concept in action with a practical example:",
        code: `# Welcome to programming!\nprint("Hello, World!")\nname = input("What's your name? ")\nprint(f"Nice to meet you, {name}!")`,
        language: "python",
        explanation: "This code demonstrates basic input/output operations - the foundation of interactive programs!"
      },
      {
        type: "interactive",
        title: "Your Turn to Code!",
        content: "Now it's your turn! Try creating your own version:",
        challenge: "Create a program that asks for the user's favorite color and responds with an encouraging message.",
        starterCode: `# Create your program here\n# Ask for favorite color\n# Display a nice message\n`,
        hints: [
          "Use input() to get user input",
          "Use print() to display messages",
          "Try using f-strings for formatting"
        ],
        solution: `# Solution\ncolor = input("What's your favorite color? ")\nprint(f"{color} is a beautiful color! Great choice!")`
      }
    ],
    practiceExercises: [
      {
        title: "Personal Greeting Program",
        description: "Create a program that introduces you",
        difficulty: "easy",
        starterCode: `# Create a program that:\n# 1. Asks for your name\n# 2. Asks for your age\n# 3. Displays a personalized greeting\n`,
        solution: `name = input("Enter your name: ")\nage = input("Enter your age: ")\nprint(f"Hello {name}! At {age}, you're at a perfect age to learn programming!")`
      }
    ],
    resources: [
      {
        title: "Python Official Tutorial",
        url: "https://docs.python.org/3/tutorial/",
        description: "Comprehensive Python learning resource"
      }
    ]
  };
}