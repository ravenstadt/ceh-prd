import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Question } from "@/data/questions";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

interface QuizCardProps {
  question: Question;
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  showResult: boolean;
}

export const QuizCard = ({ question, selectedAnswer, onSelectAnswer, showResult }: QuizCardProps) => {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="p-8 bg-card border-border shadow-lg">
        <div className="mb-6">
          <div className="text-sm text-primary font-semibold mb-2">
            Question {question.id} • {question.topic}
          </div>
          <h2 className="text-xl font-semibold text-foreground leading-relaxed whitespace-pre-wrap">
            {question.question}
          </h2>
        </div>

        <div className="space-y-3">
          {question.options.map((option) => {
            const isSelected = selectedAnswer === option.label;
            const isCorrectOption = option.label === question.correctAnswer;
            const showCorrect = showResult && isCorrectOption;
            const showWrong = showResult && isSelected && !isCorrect;

            return (
              <motion.div
                key={option.label}
                whileHover={{ scale: showResult ? 1 : 1.01 }}
                whileTap={{ scale: showResult ? 1 : 0.99 }}
              >
                <Button
                  variant="secondary"
                  className={`w-full justify-start text-left p-4 h-auto transition-all ${
                    isSelected && !showResult
                      ? "bg-primary text-primary-foreground border-primary"
                      : showCorrect
                      ? "bg-success text-success-foreground border-success"
                      : showWrong
                      ? "bg-destructive text-destructive-foreground border-destructive"
                      : "bg-secondary hover:bg-secondary/80"
                  }`}
                  onClick={() => !showResult && onSelectAnswer(option.label)}
                  disabled={showResult}
                >
                  <div className="flex items-start gap-3 w-full">
                    <span className="font-bold text-base mt-0.5 min-w-[24px]">
                      {option.label}.
                    </span>
                    <span className="flex-1 text-base">{option.text}</span>
                    {showCorrect && <Check className="w-5 h-5 mt-0.5" />}
                    {showWrong && <X className="w-5 h-5 mt-0.5" />}
                  </div>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </motion.div>
  );
};
