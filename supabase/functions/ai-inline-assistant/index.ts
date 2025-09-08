import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { supabase } from "../_shared/supabase.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { code, language, cursorPosition } = await req.json();
    
    if (!code || !language) {
      throw new Error('Missing required parameters');
    }

    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY');
    if (!OPENROUTER_API_KEY) {
      throw new Error('OpenRouter API key not configured');
    }

    console.log('Getting AI code completion suggestion', { language, codeLength: code.length });

    const prompt = constructInlinePrompt(code, language, cursorPosition || 0);

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": Deno.env.get('SUPABASE_URL') || '',
        "X-Title": "CodeLearn AI Assistant",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-flash-1.5",
        messages: [
          {
            role: "system",
            content: "You are an inline code completion AI. Provide short, contextual code suggestions that help users complete their current line or next logical step. Keep suggestions concise and relevant."
          },
          {
            role: "user", 
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.3,
        stop: ["\n\n", "```"]
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      throw new Error(`OpenRouter API error: ${response.status}`);
    }

    const data = await response.json();
    const suggestion = data.choices?.[0]?.message?.content?.trim() || "";

    console.log('AI suggestion generated:', { suggestionLength: suggestion.length });

    return new Response(
      JSON.stringify({ suggestion }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error('Error in inline-ai-assistant:', error.message);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});

function constructInlinePrompt(code: string, language: string, cursorPosition: number): string {
  const beforeCursor = code.substring(0, cursorPosition);
  const afterCursor = code.substring(cursorPosition);
  
  const lines = beforeCursor.split('\n');
  const currentLine = lines[lines.length - 1];
  const previousLines = lines.slice(-5, -1).join('\n'); // Last 5 lines for context

  return `Language: ${language}

Context (previous lines):
${previousLines}

Current line (cursor at end): ${currentLine}|

Following code:
${afterCursor.substring(0, 200)}

Provide a short inline completion suggestion that logically continues from the cursor position. Only provide the completion text, no explanations. Keep it under 50 characters when possible.`;
}