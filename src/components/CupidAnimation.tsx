import { motion } from "framer-motion";

const CupidAnimation = () => {
  return (
    <motion.div
      className="relative flex items-center justify-center"
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="relative text-7xl sm:text-8xl md:text-9xl select-none">
        💘
        {/* Wing flap effect via scaling */}
        <motion.span
          className="absolute -left-4 -top-2 text-3xl sm:text-4xl"
          animate={{ scaleX: [1, 0.3, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          ✨
        </motion.span>
        <motion.span
          className="absolute -right-4 -top-2 text-3xl sm:text-4xl"
          animate={{ scaleX: [1, 0.3, 1], rotate: [0, -10, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: 0.1 }}
        >
          ✨
        </motion.span>
      </div>

      {/* Floating heart particles */}
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-lg"
          initial={{ opacity: 0, y: 0, x: 0 }}
          animate={{
            opacity: [0, 1, 0],
            y: [0, -60 - i * 15],
            x: [(i - 2) * 10, (i - 2) * 25],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeOut",
          }}
        >
          💗
        </motion.span>
      ))}
    </motion.div>
  );
};

export default CupidAnimation;
