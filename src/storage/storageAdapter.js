/**
 * storageAdapter.js
 * 
 * Abstracted storage layer to allow easy swapping with AsyncStorage in React Native.
 */

const STORAGE_KEY = 'cricket_scorer_match_state';

export const saveMatchState = (state) => {
  try {
    const jsonValue = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error("Failed to save match state", e);
  }
};

export const loadMatchState = () => {
  try {
    const jsonValue = localStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Failed to load match state", e);
    return null;
  }
};

export const clearMatchState = () => {
  localStorage.removeItem(STORAGE_KEY);
};
