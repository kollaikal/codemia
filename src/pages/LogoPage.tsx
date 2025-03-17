
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LogoImage from "@/components/LogoImage";
import { DarkModeProps } from "@/types/common";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const LogoPage = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6 max-w-5xl">
          <div className="mb-8 space-y-2 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Codemia Logo Resources
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Download our logo in various formats and sizes for your projects, presentations, and promotional materials.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Logo Icon Only</CardTitle>
                <CardDescription>
                  Square logo without text, perfect for favicons and app icons.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <LogoImage 
                  size="xl" 
                  withBackground={true} 
                  withText={false} 
                  downloadable={true}
                  id="logo-icon"
                />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Full Logo with Text</CardTitle>
                <CardDescription>
                  Complete logo with Codemia text, ideal for headers and official materials.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-center">
                <LogoImage 
                  size="xl" 
                  withBackground={true} 
                  withText={true} 
                  downloadable={true}
                  id="full-logo"
                />
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-6 mb-12">
            <h2 className="text-2xl font-bold">Usage Guidelines</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Direct URL Links</h3>
                <p className="text-muted-foreground mb-2">Use these direct links to reference our logo in your projects:</p>
                <div className="bg-muted p-4 rounded-md">
                  <p><strong>Icon Only:</strong> <code className="bg-background/50 px-1.5 py-0.5 rounded text-sm">https://codemia.xyz/logo-icon.png</code></p>
                  <p className="mt-2"><strong>Full Logo:</strong> <code className="bg-background/50 px-1.5 py-0.5 rounded text-sm">https://codemia.xyz/logo-full.png</code></p>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold">Brand Colors</h3>
                <p className="text-muted-foreground mb-2">Our primary color palette:</p>
                <div className="flex flex-wrap gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-md bg-indigo-600 mx-auto mb-1"></div>
                    <span className="text-sm">#4F46E5</span>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-md bg-purple-700 mx-auto mb-1"></div>
                    <span className="text-sm">#7E22CE</span>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-md bg-yellow-300 mx-auto mb-1"></div>
                    <span className="text-sm">#FCD34D</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default LogoPage;
