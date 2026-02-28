import { useRef, useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import OpeningRitual from "@/pages/OpeningRitual";
import FloatingElements from "@/components/FloatingElements";
import LandingSection from "@/components/LandingSection";
import QuestionBook from "@/components/QuestionBook";
import { resetPhotoCache } from "@/lib/storage/staticPhotos";

const UNLOCK_KEY = "ourkulfi-gift-unlocked";
const SESSION_KEY = "ourkulfi-session-started";

const Index = () => {
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);

  // On mount, check if this is a new session (server restart) or just a refresh
  useEffect(() => {
    const sessionExists = sessionStorage.getItem(SESSION_KEY);
    
    if (!sessionExists) {
      // NEW SESSION (server restart) - clear everything and show gift box
      localStorage.removeItem(UNLOCK_KEY);
      resetPhotoCache(); // Reset photo selection for new session
      sessionStorage.setItem(SESSION_KEY, "true");
      setHasUnlocked(false);
    } else {
      // SAME SESSION (page refresh) - restore unlock state
      const savedUnlock = localStorage.getItem(UNLOCK_KEY);
      if (savedUnlock === "true") {
        setHasUnlocked(true);
      }
    }
    setIsLoaded(true);
  }, []);

  const handleUnlock = () => {
    setHasUnlocked(true);
    localStorage.setItem(UNLOCK_KEY, "true");
  };

  const scrollToBook = () => {
    bookRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Don't render until we've checked localStorage
  if (!isLoaded) {
    return null;
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!hasUnlocked ? (
          <OpeningRitual onComplete={handleUnlock} />
        ) : (
          <div className="relative">
            <FloatingElements />
            <LandingSection onScrollDown={scrollToBook} />
            <div ref={bookRef}>
              <QuestionBook />
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
