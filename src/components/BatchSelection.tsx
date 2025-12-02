import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { BookOpen, Shuffle, ArrowLeft } from "lucide-react";

interface BatchSelectionProps {
  poolId: string;
  totalQuestions: number;
  onSelectBatch: (batchIndex: number, randomCount?: number) => void;
  onBack: () => void;
}

export const BatchSelection = ({ poolId, totalQuestions, onSelectBatch, onBack }: BatchSelectionProps) => {
  const [randomCount, setRandomCount] = useState<number>(20);
  const [showRandomInput, setShowRandomInput] = useState(false);
  
  const batchSize = 20;
  const numberOfBatches = Math.ceil(totalQuestions / batchSize);
  
  const batches = Array.from({ length: numberOfBatches }, (_, index) => {
    const startQuestion = index * batchSize + 1;
    const endQuestion = Math.min((index + 1) * batchSize, totalQuestions);
    return {
      index,
      name: `Batch ${index + 1}`,
      description: `Questions ${startQuestion}-${endQuestion}`,
      count: endQuestion - startQuestion + 1
    };
  });

  const handleRandomBatch = () => {
    if (randomCount > 0 && randomCount <= totalQuestions) {
      onSelectBatch(-1, randomCount); // -1 indicates random batch
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-5xl"
      >
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pool Selection
        </Button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Select Question Batch
          </h1>
          <p className="text-muted-foreground text-lg">
            Exam Pool {poolId} - {totalQuestions} Questions Available
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
          {batches.map((batch, index) => (
            <motion.div
              key={batch.index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-6 bg-card border-border hover:border-primary transition-all cursor-pointer group">
                <Button
                  onClick={() => onSelectBatch(batch.index)}
                  variant="ghost"
                  className="w-full h-auto p-0 flex flex-col items-start gap-3"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-left w-full">
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {batch.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {batch.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {batch.count} questions
                    </p>
                  </div>
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: numberOfBatches * 0.05 }}
        >
          <Card className="p-6 bg-card border-border">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                <Shuffle className="w-6 h-6 text-success" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Random Mix
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Practice with random questions from all batches in this exam pool.
                </p>
                
                {showRandomInput ? (
                  <div className="space-y-4">
                    <div className="flex items-end gap-4">
                      <div className="flex-1 max-w-xs">
                        <Label htmlFor="randomCount" className="text-sm font-medium mb-2 block">
                          Number of Questions
                        </Label>
                        <Input
                          id="randomCount"
                          type="number"
                          min="1"
                          max={totalQuestions}
                          value={randomCount}
                          onChange={(e) => setRandomCount(parseInt(e.target.value) || 0)}
                          className="bg-background"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                          Max: {totalQuestions} questions
                        </p>
                      </div>
                      <Button
                        onClick={handleRandomBatch}
                        disabled={randomCount <= 0 || randomCount > totalQuestions}
                        className="bg-success text-success-foreground hover:bg-success/90"
                      >
                        Start Random Quiz
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    onClick={() => setShowRandomInput(true)}
                    variant="secondary"
                    className="gap-2"
                  >
                    <Shuffle className="w-4 h-4" />
                    Configure Random Batch
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};
