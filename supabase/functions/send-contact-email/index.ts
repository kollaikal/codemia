
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: ContactFormData = await req.json();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      throw new Error("Missing required fields");
    }

    console.log("RESEND_API_KEY exists:", !!Deno.env.get("RESEND_API_KEY"));
    console.log("Attempting to send contact email from:", name, email);

    // Email to the site owner
    const emailToOwner = await resend.emails.send({
      from: "Codemia Contact <onboarding@resend.dev>",
      to: ["info@codemia.xyz"],
      subject: `New Contact Form: ${subject}`,
      html: `
        <h1>New message from ${name}</h1>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <h2>Message:</h2>
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });

    console.log("Email to owner response:", JSON.stringify(emailToOwner));

    // Optional: confirmation email to the user
    const confirmationEmail = await resend.emails.send({
      from: "Codemia <onboarding@resend.dev>",
      to: [email],
      subject: "We've received your message",
      html: `
        <h1>Thank you for contacting us, ${name}!</h1>
        <p>We've received your message about "${subject}" and will get back to you soon.</p>
        <p>Best regards,<br>The Codemia Team</p>
      `,
    });

    console.log("Confirmation email response:", JSON.stringify(confirmationEmail));

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Email sent successfully",
        ownerEmail: emailToOwner,
        confirmationEmail: confirmationEmail
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    console.error("Error details:", error.message);
    if (error.response) {
      console.error("API Error Response:", JSON.stringify(error.response));
    }
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message,
        details: error.response || null
      }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);
