
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Award, Download } from "lucide-react";
import { formatDate } from "@/lib/utils";
import Logo from "./Logo";
import html2canvas from "html2canvas";

interface CertificateProps {
  userName: string;
  courseName: string;
  difficulty: string;
  completionDate: Date;
}

const Certificate = ({ userName, courseName, difficulty, completionDate }: CertificateProps) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const downloadCertificate = async () => {
    if (!certificateRef.current) return;
    
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        logging: false,
        backgroundColor: "#ffffff",
      });
      
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `codemia-${difficulty}-certificate-${formatDate(completionDate, "yyyy-MM-dd")}.png`;
      link.click();
    } catch (error) {
      console.error("Error generating certificate:", error);
    }
  };

  const difficultyColors = {
    easy: "text-green-600",
    medium: "text-yellow-600",
    hard: "text-red-600",
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={certificateRef}
        className="w-full max-w-3xl mx-auto p-8 bg-certificate border-8 border-double border-indigo-100 rounded-lg shadow-lg"
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-6">
            <Logo size="xl" />
          </div>
          
          <div className="mb-3 text-lg uppercase tracking-widest text-gray-600">Certificate of Achievement</div>
          
          <div className="w-2/3 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 mb-6" />
          
          <div className="my-6 text-xl">This certificate is presented to</div>
          
          <div className="my-2 text-4xl font-bold border-b-2 border-gray-300 px-4 pb-2">{userName}</div>
          
          <div className="my-6 text-xl">for successfully completing the</div>
          
          <div className={`my-2 text-3xl font-semibold ${difficultyColors[difficulty as keyof typeof difficultyColors] || "text-indigo-600"}`}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Level
          </div>
          
          <div className="my-2 text-3xl font-bold">
            {courseName}
          </div>
          
          <div className="my-6 text-md">
            <Award className="inline mr-2 text-yellow-500" size={24} />
            Completed on {formatDate(completionDate, "MMMM dd, yyyy")}
          </div>
          
          <div className="flex justify-between w-full mt-8 pt-6 border-t border-gray-200">
            <div className="text-center">
              <div className="certificate-seal flex items-center justify-center">
                <div className="text-center text-indigo-600 font-bold">
                  VERIFIED
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="mb-1">
                <img 
                  src="data:image/png;base64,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" 
                  alt="CEO Signature" 
                  className="h-14" 
                />
              </div>
              <div className="text-sm text-gray-600 font-semibold">Dr. Alex Johnson</div>
              <div className="text-xs text-gray-500">CEO, Codemia</div>
            </div>
          </div>
        </div>
      </div>
      
      <Button 
        onClick={downloadCertificate} 
        variant="outline" 
        className="mt-6 flex items-center gap-2" 
      >
        <Download size={16} />
        Download Certificate
      </Button>
    </div>
  );
};

export default Certificate;
