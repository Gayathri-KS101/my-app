import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import CupidAnimation from "./CupidAnimation";
import PhotoFrame from "./PhotoFrame";

interface LandingSectionProps {
  onScrollDown: () => void;
}

const LandingSection = ({ onScrollDown }: LandingSectionProps) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center gradient-night overflow-hidden px-4">
      {/* Stars */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-moonlight"
          style={{
            width: 1 + Math.random() * 2,
            height: 1 + Math.random() * 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 70}%`,
          }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
        />
      ))}

      {/* Moon glow */}
      <div
        className="absolute top-10 right-10 sm:right-20 w-20 h-20 sm:w-28 sm:h-28 rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, hsl(45 80% 90%) 0%, transparent 70%)",
        }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-20 flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <CupidAnimation />

        <h1 className="font-romantic text-5xl sm:text-7xl md:text-8xl text-primary-foreground text-glow-moon mt-4">
          Our Kulfi 🍨
        </h1>
        <p className="font-soft text-lg sm:text-xl text-moonlight/80 italic tracking-wide">
          "A love written in moments."
        </p>

        {/* Floating Polaroids */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 max-w-lg">
          {[0, 1, 2, 3].map((i) => (
            <PhotoFrame key={i} index={i as 0 | 1 | 2 | 3} />
          ))}
        </div>
      </motion.div>

      {/* Scroll button */}
      <motion.button
        onClick={onScrollDown}
        className="absolute bottom-8 z-20 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-4xl animate-pulse-glow rounded-full p-2">💗</span>
        <span className="text-xs font-soft text-moonlight/60 tracking-widest uppercase">Scroll Down</span>
      </motion.button>

      {/* Decorative scooter */}
      <span className="absolute bottom-6 left-6 text-2xl opacity-30 select-none">🛵</span>
      <span className="absolute top-6 left-6 text-xl opacity-20 select-none">🧁</span>

      {/* Vault link */}
      <Link
        to="/vault"
        className="absolute top-6 right-6 z-20 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground font-soft text-sm hover:bg-primary/30 transition-all shadow-glow"
      >
        💾 Memory Vault
      </Link>
    </section>
  );
};

export default LandingSection;
