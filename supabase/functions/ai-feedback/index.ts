
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const OPENROUTER_API_KEY = Deno.env.get('OPENROUTER_API_KEY')
    if (!OPENROUTER_API_KEY) {
      throw new Error('OPENROUTER_API_KEY is not set')
    }
    
    const { code, language, challenge, output } = await req.json()
    
    if (!code || !language) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: code and language are required" }), 
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 400 
        }
      )
    }
    
    const challengeContext = challenge ? `\nChallenge description: ${challenge.description}` : ''
    const outputContext = output ? `\nCode output: ${output}` : ''
    
    // Prepare prompt for the LLM
    const prompt = `As a coding instructor, analyze this ${language} code and provide constructive feedback: 
    
\`\`\`${language}
${code}
\`\`\`
${challengeContext}
${outputContext}

Provide feedback on:
1. Code quality and style
2. Efficiency and performance
3. Best practices
4. Potential bugs or edge cases
5. Suggestions for improvement

Keep your feedback concise, helpful, and educational.`

    console.log("Sending request to OpenRouter API with prompt:", prompt)
    
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://wcpcfqqdaeaifnaylidg.supabase.co",
        "X-Title": "Codemia AI Feedback"
      },
      body: JSON.stringify({
        model: "anthropic/claude-3.5-sonnet:beta",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1024,
        temperature: 0.3
      }),
    })
    
    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`OpenRouter API error: ${response.status} ${errorText}`)
    }
    
    const responseJson = await response.json()
    console.log("OpenRouter API response:", responseJson)
    
    const feedback = responseJson.choices?.[0]?.message?.content || "Unable to generate feedback at this time."
    
    return new Response(
      JSON.stringify({ feedback }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200
      }
    )
  } catch (error) {
    console.error("Error:", error.message)
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})
