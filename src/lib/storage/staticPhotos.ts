// Static photo management - photos are stored in /public/memories/
// This utility handles random selection every page load

// List of available photo paths (14 actual photos from WhatsApp)
const AVAILABLE_PHOTOS = [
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

const PHOTOS_COUNT = 4;


/**
 * Simple Fisher-Yates shuffle (random every time, guarantees unique selection)
 */
const shuffleArray = <T,>(array: T[]): T[] => {
  const arr = [...array]; // Create copy to avoid mutation

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
};

// Cache the 4 selected photos per session (until page refresh)
let cachedPhotos: string[] | null = null;

/**
 * Get selected photos - different random 4 every time (on each page load/refresh)
 * Guaranteed unique: no duplicates in the 4-photo selection
 * Uses session cache to ensure all 4 frames show the same unique set
 */
export const getSelectedPhotosForToday = (): string[] => {
  try {
    // Return cached photos if already selected this session
    if (cachedPhotos && cachedPhotos.length === PHOTOS_COUNT) {
      return cachedPhotos;
    }

    // Generate new random selection (will be cached for this session)
    // Fisher-Yates shuffle ensures all 4 are unique
    const shuffled = shuffleArray(AVAILABLE_PHOTOS);
    const selected = shuffled.slice(0, PHOTOS_COUNT);
    
    // Extra safety: verify all 4 are unique (should always be true with Fisher-Yates)
    const uniquePhotos = new Set(selected);
    if (uniquePhotos.size !== PHOTOS_COUNT) {
      console.warn("Duplicate photos detected, regenerating...");
      cachedPhotos = null; // Clear cache and retry
      return getSelectedPhotosForToday();
    }
    
    // Cache for this session
    cachedPhotos = selected;
    return selected;
  } catch (error) {
    console.error("Error getting selected photos:", error);
    // Fallback: return first 4 (which are always unique)
    return AVAILABLE_PHOTOS.slice(0, PHOTOS_COUNT);
  }
};

/**
 * Get photo for a specific index (0-3)
 */
export const getPhotoAtIndex = (index: number): string | null => {
  if (index < 0 || index >= PHOTOS_COUNT) return null;
  const photos = getSelectedPhotosForToday();
  return photos[index] || null;
};

/**
 * Reset cache (for testing or server restart simulation)
 */
export const resetPhotoCache = () => {
  cachedPhotos = null;
};

/**
 * Check if photo exists (for debugging)
 */
export const checkPhotoExists = async (photoPath: string): Promise<boolean> => {
  try {
    const response = await fetch(photoPath, { method: "HEAD" });
    return response.ok;
  } catch {
    return false;
  }
};
