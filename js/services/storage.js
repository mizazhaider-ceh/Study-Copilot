/**
 * services/storage.js
 * Wrapper for LocalStorage to handle persistence of settings and progress.
 */

export const StorageService = {
    /**
     * Get a value from localStorage, parsing JSON if possible.
     * @param {string} key - The storage key.
     * @param {*} defaultValue - Value to return if key doesn't exist.
     */
    get: (key, defaultValue = null) => {
        try {
            const value = localStorage.getItem(key);
            if (value === null) return defaultValue;
            try {
                return JSON.parse(value);
            } catch (e) {
                return value; // Return as string if not valid JSON
            }
        } catch (error) {
            console.error(`Error reading ${key} from storage:`, error);
            return defaultValue;
        }
    },

    /**
     * Save a value to localStorage, stringifying objects.
     * @param {string} key - The storage key.
     * @param {*} value - The value to store.
     */
    set: (key, value) => {
        try {
            const valueToStore = typeof value === 'object' ? JSON.stringify(value) : value;
            localStorage.setItem(key, valueToStore);
        } catch (error) {
            console.error(`Error writing ${key} to storage:`, error);
        }
    },

    /**
     * Remove a key from localStorage.
     * @param {string} key 
     */
    remove: (key) => {
        localStorage.removeItem(key);
    },

    /**
     * Clear all app-specific data (optional filter implementation).
     */
    clear: () => {
        localStorage.clear();
    }
};
