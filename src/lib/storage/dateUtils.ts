// Date utility functions

export const getCurrentDate = (): string => {
  const now = new Date();
  return now.toISOString().split("T")[0]; // Returns YYYY-MM-DD
};

export const getTimestamp = (): number => {
  return Date.now();
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const getDaysSince = (dateString: string): number => {
  const date = new Date(dateString + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = today.getTime() - date.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};
