import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen, Clock, CheckCircle } from "lucide-react";

interface ExamPoolSelectionProps {
  onSelectPool: (pool: string) => void;
}

export const ExamPoolSelection = ({ onSelectPool }: ExamPoolSelectionProps) => {
  const pools = [
    { id: "A", name: "Exam Pool A", description: "Core security concepts and methodologies" },
    { id: "B", name: "Exam Pool B", description: "Advanced attack techniques and defenses" },
    { id: "C", name: "Exam Pool C", description: "Specialized topics and emerging threats" },
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-foreground mb-4">
              CEH Exam Practice Quiz
            </h1>
            <p className="text-muted-foreground text-lg">
              Certified Ethical Hacker (CEHv12) - Select Your Exam Pool
            </p>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-8">
          {pools.map((pool, index) => (
            <motion.div
              key={pool.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 bg-card border-border hover:border-primary transition-all cursor-pointer group">
                <Button
                  onClick={() => onSelectPool(pool.id)}
                  variant="ghost"
                  className="w-full h-auto p-0 flex flex-col items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {pool.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {pool.description}
                    </p>
                  </div>
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card className="p-6 bg-card/50 border-border">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Exam Timer</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Each question has a 1.5-minute time limit. If time expires, the correct answer will be automatically revealed.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 mt-4">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Practice Mode</h3>
              <p className="text-sm text-muted-foreground">
                Review answers immediately after each question. Navigate freely between questions to reinforce your learning.
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};
