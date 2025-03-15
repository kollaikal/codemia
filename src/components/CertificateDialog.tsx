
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
import { addUserXP, getLevelXP } from "@/lib/utils";
import { useEffect } from "react";

interface CongratulationsDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  courseName: string;
  difficulty: string;
  courseType?: "python" | "sql";
}

const CongratulationsDialog = ({
  isOpen,
  onOpenChange,
  courseName,
  difficulty,
  courseType = "python",
}: CongratulationsDialogProps) => {
  const navigate = useNavigate();

  // Add XP when dialog is shown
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
      <DialogContent className="max-w-lg">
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
        <div className="py-4 text-center">
          <div className="bg-muted/30 rounded-lg p-6 mb-4">
            <Award className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Achievement Unlocked!</h3>
            <p className="text-muted-foreground">
              You've mastered the {difficulty} level concepts in {courseName}.
              Keep up the great work!
            </p>
          </div>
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

export default CongratulationsDialog;
