import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TextFileStorage } from "@/lib/storage";
import { SECTIONS, AMMU_ANSWERS } from "@/lib/cupidQuestions";
import CupidQuizModal from "./CupidQuizModal";

const QuestionPage = ({
  index,
  section,
  onRevealSuccess,
}: {
  index: number;
  section: { id: number; text: string; question: string };
  onRevealSuccess?: () => void;
}) => {
  const [showAmmuAnswer, setShowAmmuAnswer] = useState(false);
  const [hisAnswer, setHisAnswer] = useState("");
  const [hearts, setHearts] = useState<number[]>([]);
  const [displayedText, setDisplayedText] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const ammuAnswer = AMMU_ANSWERS[index];

  useEffect(() => {
    const saved = TextFileStorage.getAnswer(index);
    setHisAnswer(saved.hisAnswer);
  }, [index]);

  useEffect(() => {
    if (showAmmuAnswer && ammuAnswer) {
      let i = 0;
      setDisplayedText("");
      const interval = setInterval(() => {
        setDisplayedText(ammuAnswer.text.slice(0, i + 1));
        i++;
        if (i >= ammuAnswer.text.length) clearInterval(interval);
      }, 25);
      return () => clearInterval(interval);
    }
  }, [showAmmuAnswer, ammuAnswer]);

  const handleRevealClick = () => {
    setShowQuiz(true);
  };

  const handleQuizSuccess = () => {
    setShowAmmuAnswer(true);
    onRevealSuccess?.();
  };

  const handleHisSubmit = () => {
    TextFileStorage.updateAnswer(index, ammuAnswer.text, hisAnswer);
    setHearts((h) => [...h, Date.now()]);
    setTimeout(() => setHearts((h) => h.slice(1)), 1500);
  };

  return (
    <div className="relative p-6 sm:p-8 min-h-[500px]">
      <span className="absolute top-2 left-2 text-lg opacity-25 select-none">🧁</span>
      <span className="absolute bottom-2 right-2 text-lg opacity-25 select-none">🛵</span>
      <span className="absolute top-2 right-2 text-sm opacity-20 select-none">🌸</span>
      <span className="absolute bottom-2 left-2 text-sm opacity-20 select-none">🦋</span>

      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs font-soft font-semibold text-primary bg-primary/10 rounded-full px-3 py-1">
          {index + 1} / 14
        </span>
      </div>

      <h3 className="font-romantic text-xl sm:text-2xl text-foreground leading-relaxed mb-6">
        {section.text}
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground italic">{section.question}</p>
        </div>
      </h3>

      <div className="mb-6">
        <label className="text-sm font-soft font-semibold text-primary mb-2 block">
          💌 Ammu's Answer
        </label>
        {!showAmmuAnswer ? (
          <button
            onClick={handleRevealClick}
            className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white font-soft font-semibold hover:shadow-glow transition-all flex items-center justify-center gap-2 text-sm"
          >
            🎯 Reveal Ammu's Answer
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-xl px-4 py-3 border border-pink-300/50 dark:border-pink-700/50"
          >
            <p className="font-soft text-foreground italic leading-relaxed">{displayedText || ammuAnswer.text}</p>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {showAmmuAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <label className="text-sm font-soft font-semibold text-secondary mb-2 block">
              💬 His Answer (supports Malayalam & any language)
            </label>
            <textarea
              value={hisAnswer}
              onChange={(e) => setHisAnswer(e.target.value)}
              placeholder="Write his answer here..."
              rows={3}
              className="w-full bg-secondary/30 rounded-xl px-4 py-3 text-sm font-soft text-foreground border border-secondary/50 focus:outline-none focus:ring-2 focus:ring-secondary/40 resize-none mb-3"
            />
            <button
              onClick={handleHisSubmit}
              className="px-5 py-2 rounded-full bg-secondary text-secondary-foreground font-soft text-sm font-semibold hover:shadow-romantic transition-all"
            >
              Save 💕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CupidQuizModal
        pageIndex={index}
        isOpen={showQuiz}
        onClose={() => setShowQuiz(false)}
        onSuccess={handleQuizSuccess}
      />

      {hearts.map((id) => (
        <motion.span
          key={id}
          className="absolute text-2xl pointer-events-none"
          style={{ left: "50%", bottom: "40%" }}
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -80 }}
          transition={{ duration: 1.5 }}
        >
          💗
        </motion.span>
      ))}
    </div>
  );
};

const QuestionBook = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [allAnswers, setAllAnswers] = useState<any[]>([]);

  useEffect(() => {
    const answers = TextFileStorage.getAllAnswers();
    setAllAnswers(answers);
  }, []);

  const goTo = (page: number) => {
    setDirection(page > currentPage ? 1 : -1);
    setCurrentPage(page);
  };

  const completedCount = allAnswers.filter((a) => a.hisAnswer?.trim()).length;
  const isLastPage = currentPage === SECTIONS.length;

  const variants = {
    enter: (d: number) => ({
      x: d > 0 ? 300 : -300,
      opacity: 0,
      rotateY: d > 0 ? 15 : -15,
    }),
    center: { x: 0, opacity: 1, rotateY: 0 },
    exit: (d: number) => ({
      x: d > 0 ? -300 : 300,
      opacity: 0,
      rotateY: d > 0 ? -15 : 15,
    }),
  };

  return (
    <section id="question-book" className="relative min-h-screen gradient-garden py-16 px-4">
      <div className="absolute top-0 left-0 right-0 h-32 pointer-events-none opacity-40 flex justify-between px-4 overflow-hidden">
        <span className="text-5xl">🌺</span>
        <span className="text-4xl mt-4">🌸</span>
        <span className="text-5xl">🌺</span>
        <span className="text-4xl mt-2">🌸</span>
        <span className="text-5xl">🌺</span>
      </div>

      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-romantic text-4xl sm:text-5xl text-foreground mb-2">
          Our Kulfi 🍨
        </h2>
        <p className="font-soft text-muted-foreground text-sm">A flip-book of our love story</p>
      </motion.div>

      <div className="max-w-xs mx-auto mb-10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl">🍨</span>
          <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: "linear-gradient(90deg, hsl(340 82% 76%), hsl(25 100% 88%), hsl(270 50% 80%))",
              }}
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / SECTIONS.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="text-xs font-soft text-muted-foreground">{completedCount}/14</span>
        </div>
      </div>

      <div className="max-w-lg mx-auto">
        <div className="glass-card rounded-2xl shadow-romantic overflow-hidden min-h-[520px] relative">
          <AnimatePresence mode="wait" custom={direction}>
            {isLastPage ? (
              <motion.div
                key="final"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
                className="p-8 flex flex-col items-center justify-center min-h-[520px] text-center"
              >
                <motion.span
                  className="text-6xl mb-6"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  💗
                </motion.span>
                <h3 className="font-romantic text-2xl sm:text-3xl text-foreground mb-4">
                  "Whatever happens, this moment was ours."
                </h3>
                <p className="font-soft text-muted-foreground mb-6 text-sm">To be continued… ✨</p>
                <button
                  onClick={() => goTo(0)}
                  className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-soft font-semibold hover:shadow-glow transition-all"
                >
                  Replay Love Story 💕
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={currentPage}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4 }}
              >
                <QuestionPage
                  index={currentPage}
                  section={SECTIONS[currentPage]}
                  onRevealSuccess={() => setAllAnswers(TextFileStorage.getAllAnswers())}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between items-center mt-6 px-2">
          <button
            onClick={() => goTo(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="px-4 py-2 rounded-full bg-muted text-muted-foreground font-soft text-sm disabled:opacity-30 hover:bg-primary/10 transition-all"
          >
            ← Previous
          </button>
          <span className="font-soft text-xs text-muted-foreground">
            {isLastPage ? "The End" : `Page ${currentPage + 1} of 14`}
          </span>
          <button
            onClick={() => goTo(Math.min(SECTIONS.length, currentPage + 1))}
            disabled={isLastPage}
            className="px-4 py-2 rounded-full bg-primary text-primary-foreground font-soft text-sm disabled:opacity-30 hover:shadow-glow transition-all"
          >
            Next →
          </button>
        </div>
      </div>

      <span className="absolute bottom-4 right-4 text-2xl opacity-25 select-none">🛵</span>
      <span className="absolute bottom-4 left-4 text-xl opacity-20 select-none">🧁</span>
    </section>
  );
};

export default QuestionBook;
