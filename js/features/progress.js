/**
 * features/progress.js
 * Handles the Progress Tracker dashboard and analytics updates.
 */

import { State } from '../state.js';
import { Toast } from '../ui/toast.js';

export const ProgressTracker = {
    init: () => {
        const resetBtn = document.getElementById('reset-progress-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', ProgressTracker.reset);
        }

        // Subscribe to state changes to update UI automatically
        State.subscribe((state) => {
            ProgressTracker.render(state.progress);
        });

        // Initial render
        ProgressTracker.render(State.getState().progress);
    },

    trackSession: (type, topic = null) => {
        const state = State.getState();
        const progress = { ...state.progress };

        const today = new Date().toDateString();

        // Streak Logic
        if (progress.lastStudyDate !== today) {
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            progress.streak = progress.lastStudyDate === yesterday ? progress.streak + 1 : 1;
            progress.lastStudyDate = today;
        }

        progress.totalSessions++;

        // Rough study-time accounting: +1 minute per completed session
        // (studyTime is displayed as total minutes studied)
        progress.studyTime = (progress.studyTime || 0) + 1;

        // Add Topic if unique
        if (topic && !progress.topicsLearned.includes(topic)) {
            progress.topicsLearned.push(topic);
        }

        // Add Session Record
        const session = {
            type,
            topic: topic || type.charAt(0).toUpperCase() + type.slice(1),
            date: new Date().toLocaleString()
        };
        progress.sessions.unshift(session);
        if (progress.sessions.length > 10) progress.sessions.pop();

        // Update State (will trigger persistence and UI update)
        State.setState({ progress });
    },

    render: (progress) => {
        const total = document.getElementById('total-sessions');
        const streak = document.getElementById('study-streak');
        const topics = document.getElementById('topics-learned');
        const time = document.getElementById('time-studied');
        const list = document.getElementById('study-sessions');

        if (!total) return; // Guard if not on page

        total.textContent = progress.totalSessions;
        streak.textContent = `${progress.streak} days`;
        topics.textContent = progress.topicsLearned.length;

        const hours = Math.floor(progress.studyTime / 60);
        const minutes = progress.studyTime % 60;
        time.textContent = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

        if (progress.sessions.length > 0 && list) {
            list.innerHTML = progress.sessions.map(s => `
                <div class="flex justify-between items-center bg-white/5 rounded-lg p-3 border border-white/5">
                    <div>
                        <p class="text-white font-medium">${s.topic}</p>
                        <p class="text-white/60 text-sm">${s.date}</p>
                    </div>
                    <span class="bg-emerald-500/20 text-emerald-300 px-2 py-1 rounded text-sm capitalize font-semibold border border-emerald-500/20">${s.type}</span>
                </div>
            `).join('');
        } else if (list) {
            list.innerHTML = `<p class="text-white/60 text-center py-4">No study sessions yet.</p>`;
        }
    },

    reset: () => {
        if (confirm('Are you sure you want to reset all study progress? This cannot be undone.')) {
            // Reset state
            const emptyProgress = {
                totalSessions: 0,
                topicsLearned: [],
                studyTime: 0,
                streak: 0,
                lastStudyDate: null,
                sessions: [],
                conversationHistory: {}
            };
            State.setState({ progress: emptyProgress });
            Toast.show('Progress reset successfully', 'success');
        }
    }
};
