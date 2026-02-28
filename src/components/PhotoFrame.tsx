import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getPhotoAtIndex } from "@/lib/storage/staticPhotos";
import { getPhotoCaption, updatePhotoCaption } from "@/lib/storage/textFileStorage";

interface PhotoFrameProps {
  index: 0 | 1 | 2 | 3;
  defaultCaption?: string;
}

const tilts = [-3, 2, -2, 4];

const PhotoFrame = ({ index, defaultCaption = "Add caption..." }: PhotoFrameProps) => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editCaption, setEditCaption] = useState<string>("");

  // Load photo and caption on mount
  useEffect(() => {
    const photo = getPhotoAtIndex(index);
    setPhotoUrl(photo);

    const savedCaption = getPhotoCaption(index);
    const displayCaption = savedCaption || defaultCaption;
    setCaption(displayCaption);
    setEditCaption(displayCaption);
  }, [index, defaultCaption]);

  const handleSaveCaption = () => {
    setCaption(editCaption);
    updatePhotoCaption(index, editCaption);
    setIsModalOpen(false);
  };

  return (
    <>
      <motion.div
        className="glass-card rounded-lg p-2 cursor-pointer w-36 sm:w-44 select-none"
        style={{ rotate: tilts[index % tilts.length] }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.08, rotate: 0 }}
        onClick={() => setIsModalOpen(true)}
      >
        <div className="aspect-square rounded bg-muted/50 overflow-hidden flex items-center justify-center mb-2">
          {photoUrl ? (
            <img src={photoUrl} alt="Memory" className="w-full h-full object-cover" />
          ) : (
            <span className="text-3xl">📷</span>
          )}
        </div>
        <p className="text-xs font-soft text-center text-muted-foreground truncate">{caption}</p>
      </motion.div>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
          >
            <div className="absolute inset-0 bg-foreground/30 backdrop-blur-md" />
            <motion.div
              className="relative glass-card rounded-2xl p-6 max-w-sm w-full shadow-glow"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-romantic text-xl text-foreground mb-4 text-center">📸 Memory</h3>
              <div className="aspect-square rounded-xl bg-muted/50 overflow-hidden mb-4 flex items-center justify-center">
                {photoUrl ? (
                  <img src={photoUrl} alt="Memory" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <span className="text-4xl">📷</span>
                    <span className="text-sm font-soft">Photo will appear here</span>
                  </div>
                )}
              </div>

              <label className="block mb-4">
                <span className="text-sm font-soft font-semibold text-primary mb-2 block">📝 Caption</span>
                <input
                  type="text"
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  placeholder="Add caption in English, മലയാളം, or any language..."
                  className="w-full bg-muted/50 rounded-lg px-3 py-2 text-sm font-soft text-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </label>

              <button
                onClick={handleSaveCaption}
                className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-soft font-semibold text-sm hover:shadow-glow transition-all"
              >
                Save Caption 💕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhotoFrame;
