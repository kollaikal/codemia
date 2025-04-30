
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
    const REPLICATE_API_KEY = Deno.env.get('REPLICATE_API_KEY')
    if (!REPLICATE_API_KEY) {
      throw new Error('REPLICATE_API_KEY is not set')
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

    console.log("Sending request to Replicate API with prompt:", prompt)
    
    const response = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Authorization": `Token ${REPLICATE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        version: "2facb4a474a0462c15041b78b1ad70952ea46b5ec6ad29583c0b29dbd4249591", // meta-llama/Llama-3.1-8B-Instruct model
        input: {
          prompt,
          max_tokens: 1024,
          temperature: 0.3,
          top_p: 0.9,
        },
      }),
    })
    
    const responseJson = await response.json()
    console.log("Replicate API response:", responseJson)
    
    return new Response(
      JSON.stringify(responseJson),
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
