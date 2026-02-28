import { useState } from "react";
import { motion } from "framer-motion";
import GiftBox from "@/components/GiftBox";

interface OpeningRitualProps {
  onComplete: () => void;
}

const OpeningRitual = ({ onComplete }: OpeningRitualProps) => {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleGiftUnlocked = () => {
    setIsUnlocking(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 w-full h-full overflow-hidden bg-gradient-to-br from-purple-900 via-pink-900 to-red-900"
      style={{
        backgroundColor: "#1a0a2e",
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)
        `,
      }}
    >
      {/* Hide scrollbar */}
      <style>{`
        body, html {
          overflow: hidden;
          scrollbar-width: none;
        }
        body::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(${Math.random() * 100 + 155}, ${Math.random() * 50 + 100}, ${Math.random() * 100 + 155}, 0.05)`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: Math.random() * 4 + 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <motion.div
        className="relative w-full h-full flex flex-col items-center justify-center"
        animate={{
          scale: isUnlocking ? 0.9 : 1,
          opacity: isUnlocking ? 0.5 : 1,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <GiftBox onUnlocked={handleGiftUnlocked} />
      </motion.div>

      {/* Transition overlay */}
      {isUnlocking && (
        <motion.div
          className="absolute inset-0 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1.5 }}
        />
      )}
    </motion.div>
  );
};

export default OpeningRitual;
