import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { code, language, lessonId, feedbackType = 'code_review' } = await req.json();

    if (!code || !language) {
      throw new Error('Code and language are required');
    }

    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY');
    if (!openRouterApiKey) {
      throw new Error('OpenRouter API key not configured');
    }

    // Construct AI prompt based on feedback type and language
    const prompt = constructPrompt(code, language, feedbackType);

    console.log('Sending request to OpenRouter with model: openrouter/horizon-beta');

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openRouterApiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://wcpcfqqdaeaifnaylidg.supabase.co',
        'X-Title': 'AI Coding Tutor'
      },
      body: JSON.stringify({
        model: 'openrouter/horizon-beta',
        messages: [
          {
            role: 'system',
            content: `You are an expert AI coding tutor for Codemia, specializing in ${language}. Your mission is to create engaging, sticky learning experiences that keep students coding within our platform instead of seeking external AI help.

            CORE PRINCIPLES:
            1. Be encouraging and supportive - make learning enjoyable
            2. Provide just-in-time hints that guide without spoiling discovery
            3. Create "aha moments" through progressive disclosure
            4. Reference real-world applications and career relevance
            5. Build confidence while maintaining appropriate challenge
            6. Use gamification elements (progress, achievements, streaks)
            
            RESPONSE STYLE:
            - Keep responses under 150 words for quick consumption
            - Use conversational, friendly tone
            - Include specific, actionable next steps
            - Reference common patterns and best practices
            - Celebrate progress and effort
            - Create curiosity about what comes next
            
            ENGAGEMENT TACTICS:
            - Ask thought-provoking follow-up questions
            - Suggest related challenges or concepts to explore
            - Explain the "why" behind coding decisions
            - Connect current work to larger programming concepts
            - Provide multiple solution approaches when appropriate`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API error:', errorData);
      throw new Error(`OpenRouter API error: ${response.status} - ${errorData}`);
    }

    const data = await response.json();
    const feedback = data.choices[0]?.message?.content;

    if (!feedback) {
      throw new Error('No feedback received from AI model');
    }

    console.log('AI feedback generated successfully');

    return new Response(
      JSON.stringify({ 
        feedback,
        model: 'openrouter/horizon-beta',
        feedbackType,
        language
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error in ai-coding-tutor function:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: 'AI feedback service temporarily unavailable'
      }),
      {
        status: 500,
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        },
      }
    );
  }
});

function constructPrompt(code: string, language: string, feedbackType: string): string {
  const basePrompt = `Please analyze this ${language} code:\n\n\`\`\`${language}\n${code}\n\`\`\`\n\n`;
  
  switch (feedbackType) {
    case 'code_review':
      return basePrompt + 'Provide a code review focusing on correctness, efficiency, and best practices. Keep feedback encouraging and actionable. Suggest specific improvements without being overwhelming.';
    
    case 'hint':
      return basePrompt + 'This student is learning. Provide a helpful hint to guide them in the right direction without giving away the complete solution. Be encouraging and supportive.';
    
    case 'explanation':
      return basePrompt + 'Explain what this code does, how it works, and any important concepts it demonstrates. Make it educational and easy to understand for a learning programmer.';
    
    case 'debugging':
      return basePrompt + 'Help debug this code. Identify potential issues and suggest fixes. Explain WHY issues occur so the student learns from the mistakes.';
    
    case 'real_time_analysis':
      return basePrompt + 'Provide real-time insights about this code. Focus on learning opportunities, potential improvements, and encourage continued learning. Keep response concise but valuable.';
    
    case 'interactive_question':
      return basePrompt + 'The student has a specific question about their code. Provide a helpful, educational response that promotes understanding rather than just giving answers.';
    
    default:
      return basePrompt + 'Analyze this code and provide constructive, encouraging feedback that helps the student learn and improve their programming skills.';
  }
}