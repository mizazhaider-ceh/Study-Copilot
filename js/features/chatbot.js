/**
 * features/chatbot.js
 * Logic for the main AI Chatbot interface.
 */

import { State } from '../state.js';
import { ApiService } from '../services/api.js';
import { HistoryFeature } from './history.js';
import { Toast } from '../ui/toast.js';
import { DOM } from '../ui/dom.js';

export const Chatbot = {
    init: () => {
        const sendBtn = document.getElementById('send-btn');
        const input = document.getElementById('chat-input');
        const clearBtn = document.getElementById('clear-chat-btn');
        const exportBtn = document.getElementById('export-chat-btn');

        if (sendBtn && input) {
            sendBtn.addEventListener('click', Chatbot.sendMessage);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') Chatbot.sendMessage();
            });
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', Chatbot.exportCurrentChat);
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                sessionStorage.removeItem('currentChatSession');
                document.getElementById('chat-container').innerHTML = '';
                Chatbot.appendMessage("Hello! I'm your AI study assistant. Ask me anything about your studies, and I'll help you learn!", 'ai');
            });
        }

        window.addEventListener('load-chat-session', (e) => {
            // Load messages for e.detail.id
            const history = State.getState().progress.conversationHistory[e.detail.id];
            if (history) {
                const container = document.getElementById('chat-container');
                container.innerHTML = history.messages.map(msg =>
                    Chatbot.createMessageHTML(msg.message, msg.type)
                ).join('');
                container.scrollTop = container.scrollHeight;
                if (window.Prism) Prism.highlightAll();
            }
        });
    },

    sendMessage: async () => {
        const input = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-btn');
        const container = document.getElementById('chat-container');

        const message = input.value.trim();
        if (!message) return;

        // User Message
        Chatbot.appendMessage(message, 'user');
        input.value = '';
        sendBtn.disabled = true;

        // Session ID
        let sessionId = sessionStorage.getItem('currentChatSession');
        if (!sessionId) {
            sessionId = 'session_' + Date.now();
            sessionStorage.setItem('currentChatSession', sessionId);
        }

        // Save User Message
        HistoryFeature.saveMessage(sessionId, message, 'user');

        // Typing Indicator
        const typingId = 'typing-' + Date.now();
        container.insertAdjacentHTML('beforeend', `
            <div id="${typingId}" class="flex items-start mb-4">
                <div class="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 flex items-center justify-center text-black font-bold mr-3 shadow-lg shadow-emerald-400/20">
                    <i class="fas fa-robot text-sm"></i>
                </div>
                <div class="chat-bubble-ai">
                    <div class="typing-indicator flex gap-1">
                        <span class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></span>
                        <span class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-75"></span>
                        <span class="w-2 h-2 bg-emerald-400 rounded-full animate-bounce delay-150"></span>
                    </div>
                </div>
            </div>
        `);
        container.scrollTop = container.scrollHeight;

        try {
            const state = State.getState();
            let response;

            if (state.isDemo) {
                await new Promise(r => setTimeout(r, 1500));
                response = "I am currently in Demo Mode. Connect an API Key in settings to get real answers!";
            } else if (state.activeProvider === 'cerebras') {
                response = await ApiService.Cerebras.call(message, state.apiKeys.cerebras, 'chatbot', state.selectedModel);
            } else if (state.activeProvider === 'gemini') {
                response = await ApiService.Gemini.call(message, state.apiKeys.gemini, 'chatbot');
            } else {
                throw new Error("No API connected.");
            }

            // Remove typing indicator
            document.getElementById(typingId)?.remove();

            // AI Response
            Chatbot.appendMessage(response, 'ai');
            HistoryFeature.saveMessage(sessionId, response, 'ai');

        } catch (error) {
            document.getElementById(typingId)?.remove();
            Chatbot.appendMessage(`Error: ${error.message}`, 'error');
        } finally {
            sendBtn.disabled = false;
            input.focus();
        }
    },

    exportCurrentChat: () => {
        const sessionId = sessionStorage.getItem('currentChatSession');
        const history = sessionId ? State.getState().progress.conversationHistory[sessionId] : null;

        if (!history || history.messages.length === 0) {
            Toast.show('Nothing to export yet. Start a conversation first.', 'info');
            return;
        }

        const lines = [
            `# Study Copilot Chat Export`,
            ``,
            `Exported: ${new Date().toLocaleString()}`,
            `Messages: ${history.messages.length}`,
            ``,
            `---`,
            ``
        ];

        history.messages.forEach(msg => {
            const label = msg.type === 'user' ? 'You' : 'Study Copilot';
            const time = new Date(msg.timestamp).toLocaleTimeString();
            lines.push(`## ${label} (${time})`, ``, msg.message, ``, `---`, ``);
        });

        const blob = new Blob([lines.join('\n')], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `study-chat-${new Date().toISOString().slice(0, 10)}.md`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        Toast.show('Chat exported as Markdown.', 'success');
    },

    appendMessage: (text, type) => {        const container = document.getElementById('chat-container');
        container.insertAdjacentHTML('beforeend', Chatbot.createMessageHTML(text, type));
        container.scrollTop = container.scrollHeight;
        if (window.Prism) Prism.highlightAll();
    },

    createMessageHTML: (text, type) => {
        const isUser = type === 'user';
        const isError = type === 'error';

        const avatar = isUser
            ? `<div class="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white font-bold ml-3 flex-shrink-0"><i class="fas fa-user text-sm"></i></div>`
            : `<div class="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 flex items-center justify-center text-black font-bold mr-3 shadow-lg shadow-emerald-400/20 flex-shrink-0"><i class="fas fa-robot text-sm"></i></div>`;

        const bubbleClass = isUser
            ? 'chat-bubble-user'
            : `chat-bubble-ai ${isError ? 'error' : ''}`;

        const content = isUser ? DOM.escapeHTML(text) : DOM.renderMarkdown(text);

        // Add markdown-content class for rich styling of AI responses
        const contentClass = isUser ? 'message-content leading-relaxed' : 'message-content markdown-content leading-relaxed';

        return `
            <div class="flex items-start mb-4 ${isUser ? 'justify-end' : ''}">
                ${!isUser ? avatar : ''}
                <div class="${bubbleClass}">
                    <div class="${contentClass}">${content}</div>
                </div>
                ${isUser ? avatar : ''}
            </div>
        `;
    }
};
