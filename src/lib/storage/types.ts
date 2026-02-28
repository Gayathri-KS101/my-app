// Storage types and interfaces

export const QUESTIONS_COUNT = 14;
export const PHOTOS_COUNT = 4; // Maximum number of photo frames

export interface SavedAnswer {
  herAnswer: string;
  hisAnswer: string;
  photo: string | null;
}

export interface PhotoMemory {
  image: string | null;
  caption: string;
}

export interface DayData {
  date: string; // ISO date format: YYYY-MM-DD
  timestamp: number; // Unix timestamp
  questions: SavedAnswer[];
  photos: PhotoMemory[];
  lastModified: number;
}

export interface StorageIndex {
  [date: string]: DayData;
}
