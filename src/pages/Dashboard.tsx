
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DarkModeProps } from "@/types/common";

const Dashboard = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      
      <main className="flex-1 py-16 pt-28">
        <div className="container px-4 md:px-6">
          <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
          <p>Your personalized dashboard will be shown here.</p>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
