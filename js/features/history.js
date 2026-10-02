/**
 * features/history.js
 * Manages conversation history display, storage, and retrieval.
 */

import { State } from '../state.js';
import { StorageService } from '../services/storage.js';
import { Modal } from '../ui/modal.js';
import { Toast } from '../ui/toast.js';
import { DOM } from '../ui/dom.js';

export const HistoryFeature = {
    init: () => {
        // Event Listeners for History Modal
        const filterBtns = document.getElementById('history-filter-buttons');
        if (filterBtns) {
            filterBtns.addEventListener('click', (e) => {
                if (e.target.classList.contains('filter-btn')) {
                    // Update active state
                    filterBtns.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active', 'bg-emerald-500', 'text-black'));
                    filterBtns.querySelectorAll('.filter-btn').forEach(b => b.classList.add('bg-gray-600', 'text-white'));

                    e.target.classList.add('active', 'bg-emerald-500', 'text-black');
                    e.target.classList.remove('bg-gray-600', 'text-white');

                    HistoryFeature.renderList(e.target.dataset.filter);
                }
            });
        }

        document.getElementById('clear-all-history-btn')?.addEventListener('click', HistoryFeature.clearAll);
    },

    saveMessage: (sessionId, message, type) => {
        const state = State.getState();
        const history = state.progress.conversationHistory;

        if (!history[sessionId]) {
            history[sessionId] = {
                id: sessionId,
                title: message.substring(0, 40) + (message.length > 40 ? '...' : ''),
                startTime: Date.now(),
                messages: []
            };
        }

        history[sessionId].messages.push({
            message,
            type,
            timestamp: Date.now()
        });
        history[sessionId].lastActivity = Date.now();

        State.setState({ progress: { ...state.progress, conversationHistory: history } });
    },

    renderList: (filter = 'all') => {
        const listEl = document.getElementById('history-list');
        if (!listEl) return;

        const state = State.getState();
        const conversations = Object.values(state.progress.conversationHistory || {});
        const now = new Date();

        const filtered = conversations.filter(conv => {
            const convDate = new Date(conv.lastActivity);
            if (filter === 'today') return convDate.toDateString() === now.toDateString();
            if (filter === 'week') return now - convDate < 7 * 24 * 60 * 60 * 1000;
            if (filter === 'month') return now - convDate < 30 * 24 * 60 * 60 * 1000;
            return true;
        }).sort((a, b) => b.lastActivity - a.lastActivity);

        if (filtered.length === 0) {
            listEl.innerHTML = `<div class="text-center py-8 text-white/60"><i class="fas fa-history text-4xl mb-4 opacity-50"></i><p>No conversations found.</p></div>`;
            return;
        }

        listEl.innerHTML = filtered.map(conv => `
            <div class="history-item glass-effect-hover rounded-lg p-4 cursor-pointer mb-2 border border-white/5 hover:border-emerald-400/30 transition-all" data-id="${conv.id}">
                <div class="flex justify-between items-start mb-2">
                    <h4 class="text-white font-semibold text-lg">${DOM.escapeHTML(conv.title)}</h4>
                    <span class="text-emerald-400 text-sm font-medium">${conv.messages.length} msgs</span>
                </div>
                <div class="conversation-preview text-white/70 text-sm mb-2 truncate">${DOM.escapeHTML(conv.messages.at(-1)?.message || '...')}</div>
                <div class="text-xs text-white/50">${new Date(conv.lastActivity).toLocaleString()}</div>
            </div>
        `).join('');

        // Attach click listeners to items
        listEl.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => HistoryFeature.showDetails(item.dataset.id));
        });
    },

    showDetails: (id) => {
        const state = State.getState();
        const conversation = state.progress.conversationHistory[id];
        if (!conversation) return;

        const detailModal = document.getElementById('conversation-modal');
        const content = document.getElementById('conversation-content');
        const title = document.getElementById('conversation-title');

        if (title) title.innerHTML = `<i class="fas fa-comments text-emerald-400 mr-2"></i> ${DOM.escapeHTML(conversation.title)}`;

        if (content) {
            content.innerHTML = conversation.messages.map(msg => `
                <div class="mb-4 ${msg.type === 'user' ? 'text-right' : 'text-left'}">
                    <span class="text-xs text-white/40 block mb-1">${new Date(msg.timestamp).toLocaleTimeString()}</span>
                    <div class="inline-block p-3 rounded-lg ${msg.type === 'user' ? 'bg-emerald-600/30 border border-emerald-500/30' : 'bg-gray-700/50 border border-white/10'} text-white">
                        ${msg.type === 'user' ? DOM.escapeHTML(msg.message) : DOM.renderMarkdown(msg.message)}
                    </div>
                </div>
            `).join('');
        }

        // Setup Continue Button
        const continueBtn = document.getElementById('continue-chat-btn');
        if (continueBtn) {
            continueBtn.onclick = () => {
                sessionStorage.setItem('currentChatSession', id);
                // Dispatch event or callback to load chat
                window.dispatchEvent(new CustomEvent('load-chat-session', { detail: { id } }));
                Modal.toggle('conversation-modal', false);
                Modal.toggle('history-modal', false);
            };
        }

        Modal.toggle('conversation-modal', true);
    },

    clearAll: () => {
        if (confirm('Are you sure you want to clear ALL chat history? This cannot be undone.')) {
            const state = State.getState();
            State.setState({ progress: { ...state.progress, conversationHistory: {} } });
            HistoryFeature.renderList('all');
            Toast.show('All chat history cleared.', 'success');
        }
    }
};
