import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GiftBoxProps {
  onUnlocked: () => void;
}

const GiftBox = ({ onUnlocked }: GiftBoxProps) => {
  const [taps, setTaps] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const letters = ["I", "L", "O", "V", "E", "Y", "O", "U"];

  useEffect(() => {
    if (taps === 8 && !isUnlocked) {
      setIsUnlocked(true);
      setShowConfetti(true);
      setTimeout(() => {
        onUnlocked();
      }, 2000);
    }
  }, [taps, isUnlocked, onUnlocked]);

  const handleTap = () => {
    if (!isUnlocked && taps < 8) {
      setTaps(taps + 1);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8">
      {/* Letters Display */}
      <div className="flex gap-2 justify-center h-12">
        {letters.map((letter, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0.3, scale: 0.8 }}
            animate={{
              opacity: index < taps ? 1 : 0.3,
              scale: index < taps ? 1 : 0.8,
              color: index < taps ? "#ef4444" : "#ffffff",
            }}
            transition={{
              duration: 0.3,
              type: "spring",
              stiffness: 200,
            }}
            className="text-4xl font-romantic font-bold"
          >
            {letter}
          </motion.div>
        ))}
      </div>

      {/* Gift Box SVG */}
      <motion.div
        onClick={handleTap}
        className="cursor-pointer"
        animate={{
          scale: isUnlocked ? 0.95 : 1,
        }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <svg
          width="200"
          height="200"
          viewBox="0 0 200 200"
          className="drop-shadow-lg"
        >
          {/* Box Body */}
          <motion.rect
            x="40"
            y="100"
            width="120"
            height="80"
            fill="#dc2626"
            rx="8"
            animate={{
              fill: isUnlocked ? "#ea580c" : "#dc2626",
            }}
          />

          {/* Box Lid */}
          <motion.g
            animate={{
              rotateX: isUnlocked ? -90 : 0,
              transformOrigin: "100px 100px",
            }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              delay: 0.3,
            }}
            style={{ perspective: "1000px" }}
          >
            <rect
              x="40"
              y="60"
              width="120"
              height="50"
              fill="#f87171"
              rx="8"
            />

            {/* Lid Top Shine */}
            <ellipse cx="100" cy="75" rx="40" ry="12" fill="#fca5a5" opacity="0.6" />
          </motion.g>

          {/* Bow Center */}
          <circle cx="100" cy="85" r="15" fill="#fbbf24" />
          <circle cx="90" cy="70" r="12" fill="#fcd34d" />
          <circle cx="110" cy="70" r="12" fill="#fcd34d" />

          {/* Sparkles inside (after unlocking) */}
          <AnimatePresence>
            {isUnlocked &&
              [0, 1, 2, 3, 4].map((i) => (
                <motion.circle
                  key={i}
                  cx={100 + Math.random() * 80 - 40}
                  cy={120 + Math.random() * 60}
                  r="3"
                  fill="#fbbf24"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [1, 0],
                    scale: [1, 0],
                    y: -50,
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                  }}
                />
              ))}
          </AnimatePresence>
        </svg>
      </motion.div>

      {/* Instruction Text */}
      <motion.div
        animate={{
          opacity: isUnlocked ? 0 : 1,
        }}
        className="text-center"
      >
        <div className="text-white font-soft text-xl mb-2">
          From Mrs. Febin 💌
        </div>
        <div className="text-white/80 font-soft text-sm">
          (aka your AMMU)
        </div>
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-4 text-yellow-300 font-soft text-lg"
        >
          🎁 Tap Unlock Mechanism
        </motion.div>
      </motion.div>

      {/* Tap Counter */}
      {!isUnlocked && taps > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/60 font-soft text-sm"
        >
          {taps}/8 taps
        </motion.div>
      )}

      {/* Unlock Message */}
      <AnimatePresence>
        {isUnlocked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 0.6,
                repeat: 3,
              }}
              className="text-4xl mb-2"
            >
              🎉
            </motion.div>
            <div className="text-white font-romantic text-2xl">
              Opening your gift...
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti Effect */}
      <AnimatePresence>
        {showConfetti &&
          [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <motion.div
              key={i}
              initial={{
                x: 0,
                y: 0,
                opacity: 1,
              }}
              animate={{
                x: (Math.random() - 0.5) * 300,
                y: Math.random() * 300 + 100,
                opacity: 0,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
              }}
              className="absolute text-2xl pointer-events-none"
              style={{
                left: "50%",
                top: "50%",
              }}
            >
              {["💝", "💕", "✨", "🌸", "🎀", "💗", "🎊", "💐"][i]}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
};

export default GiftBox;
