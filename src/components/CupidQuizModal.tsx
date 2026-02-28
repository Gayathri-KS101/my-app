import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CUPID_QUIZ } from "@/lib/cupidQuestions";

interface CupidQuizModalProps {
  pageIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CupidQuizModal = ({ pageIndex, isOpen, onClose, onSuccess }: CupidQuizModalProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  if (pageIndex < 0 || pageIndex >= CUPID_QUIZ.length) return null;

  const quiz = CUPID_QUIZ[pageIndex];

  const handleSelectAnswer = (index: number) => {
    if (!submitted) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const correct = selectedAnswer === quiz.correctAnswer;
    setIsCorrect(correct);
    setSubmitted(true);

    if (correct) {
      setTimeout(() => {
        onSuccess();
        onClose();
        setSelectedAnswer(null);
        setSubmitted(false);
        setIsCorrect(false);
      }, 1500);
    }
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl border border-pink-200/50 dark:border-pink-600/30"
          >
            {/* Cupid Icon */}
            <div className="text-center mb-6">
              <motion.span
                className="text-5xl inline-block"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                💘
              </motion.span>
            </div>

            {/* Question */}
            <h3 className="font-romantic text-xl sm:text-2xl text-center text-foreground mb-6">
              {quiz.question}
            </h3>

            {/* Options */}
            {!submitted ? (
              <div className="space-y-3 mb-6">
                {quiz.options.map((option, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectAnswer(index)}
                    className={`w-full p-4 rounded-xl font-soft text-left transition-all border-2 ${
                      selectedAnswer === index
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-muted/30 text-foreground hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswer === index
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground"
                        }`}
                      >
                        {selectedAnswer === index && <span className="text-xs">✓</span>}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                {isCorrect ? (
                  <div className="text-center p-6 rounded-xl bg-green-100/50 dark:bg-green-900/30 border border-green-300/50">
                    <motion.span
                      className="text-5xl block mb-3"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.6 }}
                    >
                      ✨
                    </motion.span>
                    <p className="font-soft text-green-700 dark:text-green-300 text-sm font-semibold">
                      Cupid approves! 💕
                    </p>
                    <p className="font-soft text-green-600 dark:text-green-400 text-xs mt-2">
                      Ammu's answer is unlocked...
                    </p>
                  </div>
                ) : (
                  <div className="text-center p-6 rounded-xl bg-red-100/50 dark:bg-red-900/30 border border-red-300/50">
                    <motion.span
                      className="text-4xl block mb-3"
                      animate={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.6 }}
                    >
                      ❌
                    </motion.span>
                    <p className="font-soft text-red-700 dark:text-red-300 text-sm font-semibold">
                      Not quite! 🎯
                    </p>
                    <p className="font-soft text-red-600 dark:text-red-400 text-xs mt-2">
                      The correct answer was: <span className="font-semibold">{quiz.options[quiz.correctAnswer]}</span>
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Buttons */}
            <div className="flex gap-3">
              {!submitted ? (
                <>
                  <button
                    onClick={onClose}
                    className="flex-1 px-4 py-2 rounded-full bg-muted text-muted-foreground font-soft text-sm font-semibold hover:bg-muted/80 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className="flex-1 px-4 py-2 rounded-full bg-primary text-primary-foreground font-soft text-sm font-semibold hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit 🎯
                  </button>
                </>
              ) : isCorrect ? (
                <button
                  onClick={onClose}
                  className="w-full px-4 py-2 rounded-full bg-green-500 text-white font-soft text-sm font-semibold hover:bg-green-600 transition-all"
                >
                  Reveal Answer ✨
                </button>
              ) : (
                <>
                  <button
                    onClick={onClose}
                    className="flex-1 px-4 py-2 rounded-full bg-muted text-muted-foreground font-soft text-sm font-semibold hover:bg-muted/80 transition-all"
                  >
                    Skip
                  </button>
                  <button
                    onClick={handleRetry}
                    className="flex-1 px-4 py-2 rounded-full bg-primary text-primary-foreground font-soft text-sm font-semibold hover:shadow-glow transition-all"
                  >
                    Retry 🔄
                  </button>
                </>
              )}
            </div>

            {/* Decorative elements */}
            <div className="absolute top-2 right-4 text-2xl opacity-40">💝</div>
            <div className="absolute bottom-2 left-4 text-xl opacity-40">💞</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CupidQuizModal;
