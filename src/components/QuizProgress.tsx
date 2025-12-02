import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

interface QuizProgressProps {
  current: number;
  total: number;
  score: number;
}

export const QuizProgress = ({ current, total, score }: QuizProgressProps) => {
  const progressPercentage = (current / total) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Question {current} of {total}
        </div>
        <div className="text-sm font-semibold text-primary">
          Score: {score}/{total}
        </div>
      </div>
      <Progress value={progressPercentage} className="h-2" />
    </motion.div>
  );
};
