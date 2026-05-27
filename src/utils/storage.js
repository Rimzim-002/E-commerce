export const loadState = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const saveState = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};
