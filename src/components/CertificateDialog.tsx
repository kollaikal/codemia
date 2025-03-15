
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Award, ArrowRight } from "lucide-react";
import Certificate from "./Certificate";
import { getUsername, addUserXP, getLevelXP } from "@/lib/utils";
import { useEffect } from "react";

interface CertificateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  courseName: string;
  difficulty: string;
  courseType?: "python" | "sql";
}

const CertificateDialog = ({
  isOpen,
  onOpenChange,
  courseName,
  difficulty,
  courseType = "python",
}: CertificateDialogProps) => {
  const navigate = useNavigate();

  // Add XP when certificate is shown
  useEffect(() => {
    if (isOpen) {
      const xpAmount = getLevelXP(difficulty);
      addUserXP(xpAmount);
    }
  }, [isOpen, difficulty]);

  const handleContinueLearning = () => {
    onOpenChange(false);
    navigate(`/learn/${courseType}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Award className="text-yellow-500" />
            Congratulations!
          </DialogTitle>
          <DialogDescription>
            You've successfully completed the {difficulty} level {courseName} challenge!
            You've earned {getLevelXP(difficulty)} XP!
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Certificate
            userName={getUsername()}
            courseName={courseName}
            difficulty={difficulty}
            completionDate={new Date()}
          />
        </div>
        <div className="flex justify-end space-x-4 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleContinueLearning} className="gap-2">
            Continue Learning <ArrowRight size={16} />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CertificateDialog;
