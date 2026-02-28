// Photo storage management
import { PhotoMemory, DayData, PHOTOS_COUNT } from "./types";
import { getCurrentDate, getTimestamp } from "./dateUtils";

const PHOTOS_STORAGE_KEY = "ourkulfi-data";

const initializeEmptyPhotos = (): PhotoMemory[] => {
  return Array(PHOTOS_COUNT)
    .fill(null)
    .map(() => ({
      image: null,
      caption: "Click to add a memory...",
    }));
};

export const getPhotosForDate = (date: string): PhotoMemory[] => {
  try {
    const storage = localStorage.getItem(PHOTOS_STORAGE_KEY);
    if (!storage) return initializeEmptyPhotos();

    const data: Record<string, DayData> = JSON.parse(storage);
    if (data[date]?.photos && data[date].photos.length > 0) {
      // Ensure we have exactly PHOTOS_COUNT slots
      const photos = [...data[date].photos];
      while (photos.length < PHOTOS_COUNT) {
        photos.push({ image: null, caption: "Click to add a memory..." });
      }
      return photos.slice(0, PHOTOS_COUNT);
    }
    return initializeEmptyPhotos();
  } catch (error) {
    console.error("Error loading photos:", error);
    return initializeEmptyPhotos();
  }
};

export const savePhotosForDate = (date: string, photos: PhotoMemory[]): void => {
  try {
    const storage = localStorage.getItem(PHOTOS_STORAGE_KEY);
    const data: Record<string, DayData> = storage ? JSON.parse(storage) : {};

    // Ensure we only save PHOTOS_COUNT photos
    const trimmedPhotos = photos.slice(0, PHOTOS_COUNT);

    if (!data[date]) {
      data[date] = {
        date,
        timestamp: getTimestamp(),
        questions: Array(14)
          .fill(null)
          .map(() => ({
            herAnswer: "",
            hisAnswer: "",
            photo: null,
          })),
        photos: trimmedPhotos,
        lastModified: getTimestamp(),
      };
    } else {
      data[date].photos = trimmedPhotos;
      data[date].lastModified = getTimestamp();
    }

    localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving photos:", error);
  }
};

export const getCurrentDatePhotos = (): PhotoMemory[] => {
  return getPhotosForDate(getCurrentDate());
};

export const saveCurrentDatePhotos = (photos: PhotoMemory[]): void => {
  savePhotosForDate(getCurrentDate(), photos);
};

export const updatePhotoAtIndex = (index: number, photo: PhotoMemory): void => {
  if (index < 0 || index >= PHOTOS_COUNT) {
    console.warn(`Photo index ${index} is out of range (0-${PHOTOS_COUNT - 1})`);
    return;
  }
  const date = getCurrentDate();
  const photos = getCurrentDatePhotos();
  photos[index] = photo; // This overwrites the existing photo at this index
  saveCurrentDatePhotos(photos);
};
