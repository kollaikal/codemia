
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Linkedin } from "lucide-react";
import { DarkModeProps } from "@/types/common";

const About = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      <main className="flex-1 container px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">About Us</h1>
          <Separator className="mb-8" />
          
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                Codemia was born from a simple yet powerful realization: learning to code should be accessible, engaging, and effective for everyone. 
              </p>
              <p className="text-muted-foreground mb-4">
                In 2020, during the global pandemic, our founder Kollaikal Rupesh was teaching programming to fellow students remotely and noticed a significant gap between theoretical knowledge and practical application. Students were consuming content but struggling to apply it in real-world scenarios.
              </p>
              <p className="text-muted-foreground mb-4">
                This observation sparked the idea for a platform that would break down the barriers to learning SQL and Python programming through a unique combination of interactive challenges, immediate feedback, and a structured learning path designed to build confidence and competence.
              </p>
              <p className="text-muted-foreground">
                Today, Codemia has helped thousands of learners from diverse backgrounds transform their careers by mastering essential programming skills through our intuitive, hands-on approach to coding education.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                Our mission is to democratize programming education by creating the most accessible, engaging, and effective learning platform for SQL and Python. We believe that practical, hands-on experience is the fastest path to mastery, and we're committed to helping every learner gain the confidence and skills they need to succeed in today's data-driven world.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-muted/40 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Learn by Doing</h3>
                  <p className="text-muted-foreground">We believe that practical application is the key to truly understanding programming concepts.</p>
                </div>
                <div className="bg-muted/40 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Accessibility</h3>
                  <p className="text-muted-foreground">We're committed to making quality programming education available to everyone, regardless of background.</p>
                </div>
                <div className="bg-muted/40 p-6 rounded-lg">
                  <h3 className="font-semibold text-lg mb-2">Continuous Growth</h3>
                  <p className="text-muted-foreground">We encourage a mindset of lifelong learning and continuous improvement in everything we do.</p>
                </div>
              </div>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Leadership</h2>
              <div className="flex flex-col md:flex-row items-center gap-8 p-6 bg-muted/40 rounded-lg">
                <Avatar className="w-32 h-32">
                  <AvatarImage src="https://github.com/shadcn.png" alt="Kollaikal Rupesh" />
                  <AvatarFallback>KR</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <h3 className="font-semibold text-xl">Kollaikal Rupesh</h3>
                    <div className="text-muted-foreground">Founder & CEO</div>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    As a passionate computer science student, Kollaikal founded Codemia with a vision to transform how people learn programming. Drawing from his own learning journey and experiences teaching fellow students, he created this platform to bridge the gap between theory and practical application in coding education.
                  </p>
                  <a 
                    href="https://www.linkedin.com/in/kollaikalrupesh" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 text-primary hover:underline"
                  >
                    <Linkedin className="h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
