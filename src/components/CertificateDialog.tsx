
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Award } from "lucide-react";
import Certificate from "./Certificate";
import { getUsername } from "@/lib/utils";

interface CertificateDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  courseName: string;
  difficulty: string;
}

const CertificateDialog = ({
  isOpen,
  onOpenChange,
  courseName,
  difficulty,
}: CertificateDialogProps) => {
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
      </DialogContent>
    </Dialog>
  );
};

export default CertificateDialog;
