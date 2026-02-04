/**
 * state.js
 * Centralized state management for the application.
 * Uses a simple subscription pattern for reactivity.
 */

import { StorageService } from './services/storage.js';
import { CONSTANTS } from './config.js';

class StateManager {
    constructor() {
        this.subscribers = [];
        this.state = this.loadInitialState();
    }

    loadInitialState() {
        const savedProgress = StorageService.get(CONSTANTS.STORAGE_KEYS.PROGRESS, {});

        return {
            apiKeys: {
                cerebras: StorageService.get(CONSTANTS.STORAGE_KEYS.CEREBRAS_KEY, null),
                gemini: StorageService.get(CONSTANTS.STORAGE_KEYS.GEMINI_KEY, null)
            },
            activeProvider: StorageService.get(CONSTANTS.STORAGE_KEYS.CEREBRAS_KEY) ? 'cerebras' : (StorageService.get(CONSTANTS.STORAGE_KEYS.GEMINI_KEY) ? 'gemini' : null),
            selectedModel: StorageService.get('selectedModel') || CONSTANTS.DEFAULT_MODEL_CEREBRAS,
            currentMode: 'welcome',
            isDemo: false,
            isLoading: false,
            currentConversationId: sessionStorage.getItem('currentChatSession') || null,

            // Persistent Study Progress
            progress: {
                totalSessions: savedProgress.totalSessions || 0,
                topicsLearned: savedProgress.topicsLearned || [],
                studyTime: savedProgress.studyTime || 0,
                streak: savedProgress.streak || 0,
                lastStudyDate: savedProgress.lastStudyDate || null,
                sessions: savedProgress.sessions || [],
                conversationHistory: savedProgress.conversationHistory || {}
            }
        };
    }

    /**
     * Subscribe to state changes.
     * @param {Function} callback - Function to call when state is updated.
     */
    subscribe(callback) {
        this.subscribers.push(callback);
    }

    /**
     * Notify all subscribers of state changes.
     */
    notify() {
        this.subscribers.forEach(callback => callback(this.state));
    }

    /**
     * Update specific parts of the state.
     * @param {Object} updates - Partial state object to merge.
     */
    setState(updates) {
        this.state = { ...this.state, ...updates };

        // Persist relevant parts
        if (updates.apiKeys) {
            if (updates.apiKeys.cerebras) StorageService.set(CONSTANTS.STORAGE_KEYS.CEREBRAS_KEY, updates.apiKeys.cerebras);
            if (updates.apiKeys.gemini) StorageService.set(CONSTANTS.STORAGE_KEYS.GEMINI_KEY, updates.apiKeys.gemini);
        }

        if (updates.isDemo !== undefined) {
            StorageService.set('isDemo', updates.isDemo);
        }

        if (updates.progress) {
            StorageService.set(CONSTANTS.STORAGE_KEYS.PROGRESS, this.state.progress);
        }

        this.notify();
    }

    /**
     * Get the current state.
     */
    getState() {
        return this.state;
    }

    // Check if any API is configured
    hasApiConfigured() {
        return !!this.state.apiKeys.cerebras || !!this.state.apiKeys.gemini || this.state.isDemo;
    }
}

export const State = new StateManager();
