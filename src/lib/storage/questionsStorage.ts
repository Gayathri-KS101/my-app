// Question storage management
import { SavedAnswer, DayData, QUESTIONS_COUNT } from "./types";
import { getCurrentDate, getTimestamp } from "./dateUtils";

const QUESTIONS_STORAGE_KEY = "ourkulfi-data";

export const initializeEmptyAnswers = (): SavedAnswer[] => {
  return Array(QUESTIONS_COUNT).fill(null).map(() => ({
    herAnswer: "",
    hisAnswer: "",
    photo: null,
  }));
};

export const getQuestionsForDate = (date: string): SavedAnswer[] => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    if (!storage) return initializeEmptyAnswers();

    const data: Record<string, DayData> = JSON.parse(storage);
    if (data[date]?.questions) {
      return data[date].questions;
    }
    return initializeEmptyAnswers();
  } catch (error) {
    console.error("Error loading questions:", error);
    return initializeEmptyAnswers();
  }
};

export const saveQuestionsForDate = (date: string, answers: SavedAnswer[]): void => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    const data: Record<string, DayData> = storage ? JSON.parse(storage) : {};

    if (!data[date]) {
      data[date] = {
        date,
        timestamp: getTimestamp(),
        questions: answers,
        photos: [],
        lastModified: getTimestamp(),
      };
    } else {
      data[date].questions = answers;
      data[date].lastModified = getTimestamp();
    }

    localStorage.setItem(QUESTIONS_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving questions:", error);
  }
};

export const getCurrentDateQuestions = (): SavedAnswer[] => {
  return getQuestionsForDate(getCurrentDate());
};

export const saveCurrentDateQuestions = (answers: SavedAnswer[]): void => {
  saveQuestionsForDate(getCurrentDate(), answers);
};

export const getAllDates = (): string[] => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    if (!storage) return [];
    const data: Record<string, DayData> = JSON.parse(storage);
    return Object.keys(data).sort().reverse(); // Most recent first
  } catch (error) {
    console.error("Error getting all dates:", error);
    return [];
  }
};

export const getDayData = (date: string): DayData | null => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    if (!storage) return null;
    const data: Record<string, DayData> = JSON.parse(storage);
    return data[date] || null;
  } catch (error) {
    console.error("Error getting day data:", error);
    return null;
  }
};

export const deleteDate = (date: string): void => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    if (!storage) return;
    const data: Record<string, DayData> = JSON.parse(storage);
    delete data[date];
    localStorage.setItem(QUESTIONS_STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error deleting date:", error);
  }
};

export const exportAllData = (): string => {
  try {
    const storage = localStorage.getItem(QUESTIONS_STORAGE_KEY);
    return storage || "{}";
  } catch (error) {
    console.error("Error exporting data:", error);
    return "{}";
  }
};
