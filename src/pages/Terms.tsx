
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { DarkModeProps } from "@/types/common";

const Terms = ({ toggleDarkMode, isDarkMode }: DarkModeProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />
      <main className="flex-1 container px-4 md:px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">Terms of Service</h1>
          <Separator className="mb-8" />
          
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p className="text-muted-foreground">
                Welcome to Codemia. These Terms of Service ("Terms") govern your access to and use of the Codemia website, services, and applications (the "Service"). By accessing or using the Service, you agree to be bound by these Terms.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">2. Accounts</h2>
              <p className="text-muted-foreground mb-4">
                When you create an account with us, you must provide accurate, complete, and current information at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.
              </p>
              <p className="text-muted-foreground">
                You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password. You agree not to disclose your password to any third party.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">3. User Content</h2>
              <p className="text-muted-foreground mb-4">
                Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material ("Content"). You are responsible for the Content that you post on or through the Service, including its legality, reliability, and appropriateness.
              </p>
              <p className="text-muted-foreground">
                By posting Content on or through the Service, you represent and warrant that the Content is yours or you have the right to use it and the right to grant us the rights and license as provided in these Terms.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
              <p className="text-muted-foreground mb-4">
                The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of Codemia and its licensors. The Service is protected by copyright, trademark, and other laws.
              </p>
              <p className="text-muted-foreground">
                Our trademarks and trade dress may not be used in connection with any product or service without the prior written consent of Codemia.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">5. Subscription and Payment</h2>
              <p className="text-muted-foreground mb-4">
                Some of our Services are offered on a subscription basis. You will be billed in advance on a recurring and periodic basis ("Billing Cycle"). Billing cycles are set on a monthly or annual basis, depending on the type of subscription plan you select.
              </p>
              <p className="text-muted-foreground">
                At the end of each Billing Cycle, your subscription will automatically renew under the same conditions unless you cancel it or Codemia cancels it. You may cancel your subscription renewal either through your online account or by contacting our customer support team.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">6. Prohibited Uses</h2>
              <p className="text-muted-foreground mb-4">
                You may use our Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:
              </p>
              <ul className="list-disc ml-6 space-y-2 text-muted-foreground">
                <li>In any way that violates any applicable national or international law or regulation.</li>
                <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail," "chain letter," "spam," or any other similar solicitation.</li>
                <li>To impersonate or attempt to impersonate Codemia, a Codemia employee, another user, or any other person or entity.</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                In no event shall Codemia, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">8. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
              </p>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground">
                If you have any questions about these Terms, please contact us at info@codemia.xyz.
              </p>
            </section>
            
            <p className="text-sm text-muted-foreground mt-8">Last Updated: {new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
