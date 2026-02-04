/**
 * ui/theme.js
 * Handles application theming by toggling data-attributes on the HTML element.
 */

import { StorageService } from '../services/storage.js';
import { CONSTANTS } from '../config.js';

export const ThemeManager = {
    init: () => {
        const savedTheme = StorageService.get(CONSTANTS.STORAGE_KEYS.THEME, 'glass');
        ThemeManager.setTheme(savedTheme);
    },

    setTheme: (themeName) => {
        if (!CONSTANTS.THEMES.includes(themeName)) return;

        document.documentElement.setAttribute('data-theme', themeName);
        StorageService.set(CONSTANTS.STORAGE_KEYS.THEME, themeName);

        // Update active state in UI if selector exists
        const selector = document.getElementById('theme-selector');
        if (selector) selector.value = themeName;
    }
};
