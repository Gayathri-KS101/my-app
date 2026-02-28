import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// All 14 photos from /public/memories
const ALL_PHOTOS = [
  "/memories/WhatsApp Image 2026-02-28 at 8.02.44 PM (1).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.44 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.45 PM (1).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.45 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.46 PM (1).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.46 PM (2).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.46 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.47 PM (1).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.47 PM (2).jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.02.47 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.04.52 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.04.53 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.08.22 PM.jpeg",
  "/memories/WhatsApp Image 2026-02-28 at 8.09.10 PM.jpeg",
];

const StorageDashboard = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <div className="min-h-screen gradient-night py-16 px-4">
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-romantic text-5xl sm:text-6xl text-primary-foreground text-glow-moon mb-4">
          Memory Vault 💾
        </h1>
        <p className="font-soft text-lg text-moonlight/80 italic">
          All our moments together ✨
        </p>
      </motion.div>

      {/* Photo Grid */}
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {ALL_PHOTOS.map((photo, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedPhoto(idx)}
              className="cursor-pointer group"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-romantic hover:shadow-glow transition-all">
                <img
                  src={photo}
                  alt={`Memory ${idx + 1}`}
                  className="w-full h-56 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x300?text=Memory";
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                  <div className="w-full p-4">
                    <p className="font-soft text-white text-sm">Photo {idx + 1}/14</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-60 bg-primary/80 hover:bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center transition-all"
              >
                ✕
              </motion.button>

              {/* Image */}
              <img
                src={ALL_PHOTOS[selectedPhoto]}
                alt={`Memory ${selectedPhoto + 1}`}
                className="w-full rounded-2xl shadow-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x600?text=Memory";
                }}
              />

              {/* Photo Info */}
              <div className="mt-4 text-center">
                <p className="font-soft text-primary-foreground text-lg">
                  Memory {selectedPhoto + 1} of 14
                </p>
              </div>

              {/* Navigation */}
              <div className="flex gap-4 justify-center mt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setSelectedPhoto((p) => (p === null ? null : p > 0 ? p - 1 : ALL_PHOTOS.length - 1))
                  }
                  className="px-6 py-3 rounded-full bg-primary/80 hover:bg-primary text-primary-foreground font-soft font-semibold transition-all"
                >
                  ← Previous
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedPhoto(null)}
                  className="px-6 py-3 rounded-full bg-secondary/80 hover:bg-secondary text-secondary-foreground font-soft font-semibold transition-all"
                >
                  Close
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setSelectedPhoto((p) => (p === null ? null : p < ALL_PHOTOS.length - 1 ? p + 1 : 0))
                  }
                  className="px-6 py-3 rounded-full bg-primary/80 hover:bg-primary text-primary-foreground font-soft font-semibold transition-all"
                >
                  Next →
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Stats */}
      <motion.div
        className="text-center mt-16 pt-8 border-t border-border/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="font-soft text-moonlight/60">
          Total Memories: <span className="text-primary font-semibold">14 photos</span>
        </p>
        <p className="font-soft text-moonlight/50 text-sm mt-2">
          Each photo is a moment of our love story 💕
        </p>
      </motion.div>

      {/* Decorative Elements */}
      <span className="absolute top-10 right-10 text-4xl opacity-20 select-none">📸</span>
      <span className="absolute bottom-10 left-10 text-3xl opacity-20 select-none">💕</span>
    </div>
  );
};

export default StorageDashboard;
