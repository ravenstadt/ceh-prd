import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface QuizTimerProps {
  onTimeUp: () => void;
  isRevealed: boolean;
  questionId: number;
}

export const QuizTimer = ({ onTimeUp, isRevealed, questionId }: QuizTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(90); // 1.5 minutes = 90 seconds

  useEffect(() => {
    // Reset timer when question changes
    setTimeLeft(90);
  }, [questionId]);

  useEffect(() => {
    // Don't run timer if answer is already revealed
    if (isRevealed || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRevealed, timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const percentage = (timeLeft / 90) * 100;
  
  // Color changes based on time remaining
  const getColor = () => {
    if (percentage > 50) return "text-success";
    if (percentage > 25) return "text-yellow-500";
    return "text-destructive";
  };

  const getBarColor = () => {
    if (percentage > 50) return "bg-success";
    if (percentage > 25) return "bg-yellow-500";
    return "bg-destructive";
  };

  if (isRevealed) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="w-4 h-4" />
        <span className="text-sm font-medium">Time's up!</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className={`w-5 h-5 ${getColor()}`} />
          <span className={`text-lg font-bold tabular-nums ${getColor()}`}>
            {minutes}:{seconds.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-sm text-muted-foreground">remaining</span>
      </div>
      
      <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className={`h-full ${getBarColor()}`}
          initial={{ width: "100%" }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
};
