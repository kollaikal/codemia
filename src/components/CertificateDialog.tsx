
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Award, ArrowRight } from "lucide-react";
import { getUsername, addUserXP, getLevelXP } from "@/lib/utils";
import { useEffect } from "react";

interface ChallengeCompletedDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  courseName: string;
  difficulty: string;
  courseType?: "python" | "sql";
}

const ChallengeCompletedDialog = ({
  isOpen,
  onOpenChange,
  courseName,
  difficulty,
  courseType = "python",
}: ChallengeCompletedDialogProps) => {
  const navigate = useNavigate();

  // Add XP when dialog is shown
  useEffect(() => {
    if (isOpen) {
      const xpAmount = getLevelXP(difficulty);
      if (typeof xpAmount === 'number') {
        addUserXP(xpAmount);
      }
    }
  }, [isOpen, difficulty]);

  const handleContinueLearning = () => {
    onOpenChange(false);
    navigate(`/learn/${courseType}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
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
        
        <DialogFooter className="flex justify-end space-x-4 mt-4">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleContinueLearning} className="gap-2">
            Continue Learning <ArrowRight size={16} />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ChallengeCompletedDialog;
