import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { QuizCard } from "@/components/QuizCard";
import { QuizProgress } from "@/components/QuizProgress";
import { QuizResults } from "@/components/QuizResults";
import { ExamPoolSelection } from "@/components/ExamPoolSelection";
import { BatchSelection } from "@/components/BatchSelection";
import { QuizTimer } from "@/components/QuizTimer";
import { questions, Question } from "@/data/questions";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  const [selectedPool, setSelectedPool] = useState<string | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<number | null>(null);
  const [randomQuestionCount, setRandomQuestionCount] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(new Array(questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [revealedAnswers, setRevealedAnswers] = useState<boolean[]>(new Array(questions.length).fill(false));

  // Filter questions by selected pool
  const poolQuestions = useMemo(() => {
    if (!selectedPool) return questions;
    return questions.filter(q => q.topic === `Exam Pool ${selectedPool}`);
  }, [selectedPool]);

  // Filter questions by batch or random selection
  const filteredQuestions = useMemo(() => {
    if (selectedBatch === null) return poolQuestions;
    
    const batchSize = 20;
    
    // Random batch (-1)
    if (selectedBatch === -1 && randomQuestionCount) {
      // Shuffle and take randomQuestionCount questions
      const shuffled = [...poolQuestions].sort(() => Math.random() - 0.5);
      return shuffled.slice(0, randomQuestionCount);
    }
    
    // Regular batch
    const startIndex = selectedBatch * batchSize;
    const endIndex = startIndex + batchSize;
    return poolQuestions.slice(startIndex, endIndex);
  }, [poolQuestions, selectedBatch, randomQuestionCount]);

  const handleSelectAnswer = (answer: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleCheckAnswer = () => {
    const newRevealed = [...revealedAnswers];
    newRevealed[currentQuestion] = true;
    setRevealedAnswers(newRevealed);
  };

  const handleTimeUp = () => {
    // Auto-reveal answer when time runs out
    handleCheckAnswer();
  };

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    setShowResults(true);
  };

  const handleSelectBatch = (batchIndex: number, randomCount?: number) => {
    setSelectedBatch(batchIndex);
    if (randomCount) {
      setRandomQuestionCount(randomCount);
    }
  };

  const handleBackToPoolSelection = () => {
    setSelectedPool(null);
    setSelectedBatch(null);
    setRandomQuestionCount(null);
  };

  const handleBackToBatchSelection = () => {
    setSelectedBatch(null);
    setRandomQuestionCount(null);
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setRevealedAnswers(new Array(questions.length).fill(false));
  };

  const handleRestart = () => {
    setSelectedPool(null);
    setSelectedBatch(null);
    setRandomQuestionCount(null);
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowResults(false);
    setRevealedAnswers(new Array(questions.length).fill(false));
  };

  const calculateScore = () => {
    return answers.reduce((score, answer, index) => {
      if (answer === filteredQuestions[index].correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };

  // Show pool selection screen if no pool is selected
  if (!selectedPool) {
    return <ExamPoolSelection onSelectPool={setSelectedPool} />;
  }

  // Show batch selection screen if pool is selected but no batch chosen
  if (selectedPool && selectedBatch === null) {
    return (
      <BatchSelection
        poolId={selectedPool}
        totalQuestions={poolQuestions.length}
        onSelectBatch={handleSelectBatch}
        onBack={handleBackToPoolSelection}
      />
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <QuizResults
          score={calculateScore()}
          total={filteredQuestions.length}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  const isAnswered = answers[currentQuestion] !== null;
  const isRevealed = revealedAnswers[currentQuestion];
  const allAnswered = answers.every((answer) => answer !== null);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  CEH Exam Practice Quiz - Pool {selectedPool}
                  {selectedBatch === -1 ? " (Random)" : selectedBatch !== null ? ` - Batch ${selectedBatch + 1}` : ""}
                </h1>
                <p className="text-muted-foreground">
                  Certified Ethical Hacker (CEHv12) - Test Your Knowledge
                </p>
              </div>
              <Button
                variant="ghost"
                onClick={handleBackToBatchSelection}
                className="gap-2"
              >
                Change Batch
              </Button>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <QuizProgress
              current={currentQuestion + 1}
              total={filteredQuestions.length}
              score={calculateScore()}
            />
            <QuizTimer
              onTimeUp={handleTimeUp}
              isRevealed={isRevealed}
              questionId={filteredQuestions[currentQuestion].id}
            />
          </div>

          <QuizCard
            question={filteredQuestions[currentQuestion]}
            selectedAnswer={answers[currentQuestion]}
            onSelectAnswer={handleSelectAnswer}
            showResult={isRevealed}
          />

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="gap-2 w-full sm:w-auto"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>

            <div className="flex gap-2 w-full sm:w-auto">
              {!isRevealed && isAnswered && (
                <Button
                  onClick={handleCheckAnswer}
                  className="gap-2 flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <CheckCircle className="w-4 h-4" />
                  Check Answer
                </Button>
              )}

              {currentQuestion === filteredQuestions.length - 1 && isRevealed ? (
                <Button
                  onClick={handleFinish}
                  disabled={!allAnswered}
                  className="gap-2 flex-1 sm:flex-none bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Finish Quiz
                  <CheckCircle className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={currentQuestion === filteredQuestions.length - 1}
                  className="gap-2 flex-1 sm:flex-none"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
