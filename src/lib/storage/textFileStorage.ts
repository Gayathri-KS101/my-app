// Text file storage for captions and answers
// Saves as JSON in localStorage (can be exported as .txt/.json file)

import { getCurrentDate, getTimestamp } from "./dateUtils";

const STORAGE_KEY = "ourkulfi-data-v2";

export interface PhotoCaption {
  index: 0 | 1 | 2 | 3; // 4 photo slots
  caption: string; // Supports Malayalam and any Unicode
}

export interface Answer {
  pageIndex: number; // 0-13 (14 pages)
  herAnswer: string;
  hisAnswer: string;
}

export interface DayData {
  date: string; // YYYY-MM-DD
  timestamp: number;
  lastModified: number;
  photoCaptions: PhotoCaption[]; // 4 captions
  answers: Answer[]; // 14 answers
}

/**
 * Initialize empty day data structure
 */
const initializeEmptyDay = (): DayData => {
  return {
    date: getCurrentDate(),
    timestamp: getTimestamp(),
    lastModified: getTimestamp(),
    photoCaptions: [
      { index: 0, caption: "" },
      { index: 1, caption: "" },
      { index: 2, caption: "" },
      { index: 3, caption: "" },
    ],
    answers: Array(14)
      .fill(null)
      .map((_, i) => ({
        pageIndex: i,
        herAnswer: "",
        hisAnswer: "",
      })),
  };
};

/**
 * Get all stored data
 */
const getAllData = (): Record<string, DayData> => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    return JSON.parse(stored);
  } catch (error) {
    console.error("Error loading storage:", error);
    return {};
  }
};

/**
 * Save all data
 */
const saveAllData = (data: Record<string, DayData>): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving storage:", error);
  }
};

/**
 * Get today's data
 */
export const getTodayData = (): DayData => {
  const date = getCurrentDate();
  const allData = getAllData();
  return allData[date] || initializeEmptyDay();
};

/**
 * Get specific day's data
 */
export const getDayData = (date: string): DayData => {
  const allData = getAllData();
  return allData[date] || initializeEmptyDay();
};

/**
 * Update photo caption at index
 */
export const updatePhotoCaption = (index: 0 | 1 | 2 | 3, caption: string): void => {
  const date = getCurrentDate();
  const allData = getAllData();
  const dayData = allData[date] || initializeEmptyDay();

  const captionIndex = dayData.photoCaptions.findIndex((c) => c.index === index);
  if (captionIndex !== -1) {
    dayData.photoCaptions[captionIndex].caption = caption;
  } else {
    dayData.photoCaptions.push({ index, caption });
  }

  dayData.lastModified = getTimestamp();
  allData[date] = dayData;
  saveAllData(allData);
};

/**
 * Get photo caption at index
 */
export const getPhotoCaption = (index: 0 | 1 | 2 | 3): string => {
  const data = getTodayData();
  const caption = data.photoCaptions.find((c) => c.index === index);
  return caption?.caption || "";
};

/**
 * Update answer for a page
 */
export const updateAnswer = (pageIndex: number, herAnswer: string, hisAnswer: string): void => {
  if (pageIndex < 0 || pageIndex >= 14) {
    console.warn(`Invalid page index: ${pageIndex}`);
    return;
  }

  const date = getCurrentDate();
  const allData = getAllData();
  const dayData = allData[date] || initializeEmptyDay();

  const answerIndex = dayData.answers.findIndex((a) => a.pageIndex === pageIndex);
  if (answerIndex !== -1) {
    dayData.answers[answerIndex] = { pageIndex, herAnswer, hisAnswer };
  }

  dayData.lastModified = getTimestamp();
  allData[date] = dayData;
  saveAllData(allData);
};

/**
 * Get answer for a page
 */
export const getAnswer = (pageIndex: number): Answer => {
  const data = getTodayData();
  const answer = data.answers.find((a) => a.pageIndex === pageIndex);
  return answer || { pageIndex, herAnswer: "", hisAnswer: "" };
};

/**
 * Get all answers for today
 */
export const getAllAnswers = (): Answer[] => {
  return getTodayData().answers;
};

/**
 * Get all photo captions for today
 */
export const getAllPhotoCaptions = (): PhotoCaption[] => {
  return getTodayData().photoCaptions;
};

/**
 * Export today's data as text/JSON file content
 */
/**
 * Export today's data as formatted plain text
 */
export const exportTodayAsText = (): string => {
  const data = getTodayData();

  const lastModified = new Date(data.lastModified).toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const lines: string[] = [];

  lines.push(`Date: ${data.date}`);
  lines.push(`Last Modified: ${lastModified}`);
  lines.push("");
  lines.push("--- PHOTO CAPTIONS ---");
  data.photoCaptions.forEach((c, i) => {
    lines.push(`Photo ${i + 1}: ${c.caption || ""}`);
  });
  lines.push("");
  lines.push("--- QUESTION ANSWERS ---");
  data.answers.forEach((a, i) => {
    lines.push("");
    lines.push(`Question ${i + 1}`);
    lines.push(`Her Answer: ${a.herAnswer}`);
    lines.push(`His Answer: ${a.hisAnswer}`);
  });

  return lines.join("\n");
};

/**
 * Export as downloadable .txt file (Unicode/Malayalam safe)
 */
export const downloadAsFile = (filename: string = "our-kulfi-memories.txt"): void => {
  const content = exportTodayAsText();
  const blob = new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
