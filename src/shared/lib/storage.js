// Утилиты для работы с localStorage

const STORAGE_KEY = "property_crimes_history";

export const storage = {
  getHistory: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return [];
    }
  },

  saveSession: (session) => {
    try {
      const history = storage.getHistory();
      history.unshift(session);
      // Храним максимум 50 записей
      const trimmedHistory = history.slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
      return trimmedHistory;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return [];
    }
  },

  deleteSession: (sessionId) => {
    try {
      const history = storage.getHistory();
      const newHistory = history.filter((s) => s.id !== sessionId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      return newHistory;
    } catch (error) {
      console.error("Error deleting from localStorage:", error);
      return [];
    }
  },

  clearHistory: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      return [];
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      return [];
    }
  },
};
