import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Trophy, RotateCcw } from "lucide-react";

interface QuizResultsProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export const QuizResults = ({ score, total, onRestart }: QuizResultsProps) => {
  const percentage = Math.round((score / total) * 100);
  const passed = percentage >= 70;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto"
    >
      <Card className="p-12 bg-card border-border shadow-2xl text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <Trophy
            className={`w-24 h-24 mx-auto ${
              passed ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </motion.div>

        <h1 className="text-4xl font-bold mb-4 text-foreground">Quiz Complete!</h1>

        <div className="space-y-6 mb-8">
          <div>
            <div className="text-6xl font-bold mb-2">
              <span className={passed ? "text-primary" : "text-destructive"}>
                {percentage}%
              </span>
            </div>
            <div className="text-xl text-muted-foreground">
              {score} out of {total} correct
            </div>
          </div>

          <div className="max-w-md mx-auto">
            <div
              className={`p-4 rounded-lg ${
                passed
                  ? "bg-success/10 border border-success/20"
                  : "bg-destructive/10 border border-destructive/20"
              }`}
            >
              <p className={`font-semibold ${passed ? "text-success" : "text-destructive"}`}>
                {passed
                  ? "🎉 Excellent work! You're ready for the CEH exam!"
                  : "Keep studying! Review the material and try again."}
              </p>
            </div>
          </div>
        </div>

        <Button
          onClick={onRestart}
          size="lg"
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <RotateCcw className="w-5 h-5" />
          Take Quiz Again
        </Button>
      </Card>
    </motion.div>
  );
};
