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
            content: `You are an expert coding tutor specializing in ${language}. Provide concise, actionable feedback that helps users improve their coding skills. Focus on:
            1. Code correctness and efficiency
            2. Best practices and conventions
            3. Learning opportunities
            4. Encouraging and constructive tone
            
            Keep responses under 200 words and always include at least one specific improvement suggestion.`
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
      return basePrompt + 'Provide a code review focusing on correctness, efficiency, and best practices. Suggest specific improvements.';
    
    case 'hint':
      return basePrompt + 'This code might have issues or could be improved. Provide a helpful hint without giving away the complete solution.';
    
    case 'explanation':
      return basePrompt + 'Explain what this code does, how it works, and any important concepts it demonstrates.';
    
    case 'debugging':
      return basePrompt + 'Help debug this code. Identify potential issues and suggest fixes.';
    
    default:
      return basePrompt + 'Analyze this code and provide constructive feedback for learning purposes.';
  }
}