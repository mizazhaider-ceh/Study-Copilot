/**
 * features/tools.js
 * Generators for Questions, Notes, Summaries, etc.
 */

import { State } from '../state.js';
import { ApiService } from '../services/api.js';
import { DOM } from '../ui/dom.js';
import { Toast } from '../ui/toast.js';
import { ProgressTracker } from './progress.js';
import { FileProcessor } from '../services/file-processor.js';

export const StudyTools = {
    init: () => {
        StudyTools.setupQuestions();
        StudyTools.setupDocQA();
        StudyTools.setupTeacher();
        StudyTools.setupSummarizer();
        StudyTools.setupNotes();
        StudyTools.setupRoadmap();
        StudyTools.setupAnalogy();
    },

    // Helper to handle common generation flow
    handleGeneration: async (btnId, outputId, mode, promptBuilder, topicExtractor) => {
        const btn = document.getElementById(btnId);
        const output = document.getElementById(outputId);

        if (!btn || !output) return;

        btn.addEventListener('click', async () => {
            const prompt = promptBuilder();
            if (!prompt) return;

            DOM.setLoading(btn, output, true);
            const state = State.getState();

            try {
                let response;
                if (state.isDemo) {
                    await new Promise(r => setTimeout(r, 1000));
                    response = "Demo Mode: Logic would be executed here.";
                } else if (state.activeProvider === 'cerebras') {
                    response = await ApiService.Cerebras.call(prompt, state.apiKeys.cerebras, mode, state.selectedModel);
                } else if (state.activeProvider === 'gemini') {
                    response = await ApiService.Gemini.call(prompt, state.apiKeys.gemini, mode);
                } else {
                    throw new Error("No API connected.");
                }

                const actions = [
                    { id: 'copy', content: response, label: 'Copy', icon: 'copy', class: 'btn-glass px-3 py-1 rounded text-sm' },
                    { id: 'download', content: response, label: 'Download', icon: 'download', class: 'btn-glass px-3 py-1 rounded text-sm' }
                ];

                DOM.renderOutput(output, response, actions);

                // Extract topic for clean progress tracking
                const topic = topicExtractor ? topicExtractor() : mode;
                ProgressTracker.trackSession(mode, topic);

            } catch (error) {
                DOM.renderOutput(output, `**Error:** ${error.message}`);
                Toast.show(error.message, 'error');
            } finally {
                DOM.setLoading(btn, output, false);
            }
        });
    },

    setupQuestions: () => {
        StudyTools.setupFileUpload('questions');

        StudyTools.handleGeneration(
            'generate-questions-btn',
            'questions-output',
            'questions',
            () => {
                const topic = document.getElementById('question-topic').value.trim();
                const fileContext = document.getElementById('questions-file-input').dataset.content || '';

                if (!topic && !fileContext) { Toast.show('Please enter a topic or upload a file', 'error'); return null; }

                const difficulty = document.getElementById('difficulty-level').value;
                const count = document.getElementById('question-count').value;

                let prompt = `Generate ${count} ${difficulty}-level practice questions.`;
                if (topic) prompt += ` Topic: "${topic}".`;
                if (fileContext) prompt += `\n\nBase your questions on the following document context:\n${fileContext.substring(0, 15000)}`;

                prompt += `\n\nHide answers initially (e.g. at the bottom).`;
                return prompt;
            },
            () => document.getElementById('question-topic').value || 'Uploaded Document'
        );
    },



    setupDocQA: () => {
        StudyTools.handleGeneration(
            'ask-doc-btn',
            'doc-qa-output',
            'questions', // Re-use questions mode for API key context
            () => {
                const question = document.getElementById('doc-question-input').value.trim();
                const fileContext = document.getElementById('questions-file-input').dataset.content || '';

                if (!question) { Toast.show('Please enter a question', 'error'); return null; }
                if (!fileContext) { Toast.show('Please upload a document first', 'error'); return null; }

                return `Answer the following question based ONLY on the provided document context.\n\nQuestion: "${question}"\n\nDocument Context:\n${fileContext.substring(0, 15000)}`;
            },
            () => 'Document Answer'
        );
    },

    setupTeacher: () => {
        StudyTools.setupFileUpload('teacher');

        StudyTools.handleGeneration(
            'teach-topic-btn',
            'teaching-output',
            'teacher',
            () => {
                const topic = document.getElementById('teach-topic').value.trim();
                const style = document.getElementById('learning-style').value;
                const fileContext = document.getElementById('teacher-file-input').dataset.content || '';

                if (!topic && !fileContext) { Toast.show('Please enter a topic or upload a file', 'error'); return null; }

                let prompt = `Act as an expert teacher. Explain the topic "${topic}" in a "${style}" style.`;
                if (fileContext) prompt += `\n\nBase your explanation on the following document context:\n${fileContext.substring(0, 10000)}`;
                return prompt;
            },
            () => document.getElementById('teach-topic').value || 'Uploaded Document'
        );
    },

    setupSummarizer: () => {
        StudyTools.setupFileUpload('summarizer');

        StudyTools.handleGeneration(
            'summarize-btn',
            'summary-output',
            'summarizer',
            () => {
                const text = document.getElementById('text-to-summarize').value.trim();
                if (!text) { Toast.show('Please enter text or upload a file', 'error'); return null; }

                const length = document.getElementById('summary-length').value;
                const focus = document.getElementById('summary-focus').value;
                return `Summarize the following text. Length: ${length}. Focus: ${focus}.\n\nText:\n${text}`;
            },
            () => 'Text Summary'
        );
    },

    setupNotes: () => {
        StudyTools.setupFileUpload('notes');

        StudyTools.handleGeneration(
            'clean-notes-btn',
            'cleaned-notes-output',
            'notes',
            () => {
                const notes = document.getElementById('raw-notes').value.trim();
                if (!notes) { Toast.show('Please input notes to clean', 'error'); return null; }

                const style = document.getElementById('organization-style').value;
                const features = document.getElementById('note-features').value;
                return `Clean, organize, and format these notes. Style: ${style}. Tasks: ${features}.\n\nRaw Notes:\n${notes}`;
            },
            () => 'Notes Cleanup'
        );
    },

    setupRoadmap: () => {
        StudyTools.handleGeneration(
            'generate-roadmap-btn',
            'roadmap-output',
            'roadmap',
            () => {
                const topic = document.getElementById('roadmap-topic').value.trim();
                if (!topic) { Toast.show('Please enter a skill or topic', 'error'); return null; }
                const level = document.getElementById('roadmap-expertise').value;
                return `Create a step-by-step learning roadmap for "${topic}" for a student at "${level}" level. Include resources and milestones.`;
            },
            () => document.getElementById('roadmap-topic').value
        );
    },

    setupAnalogy: () => {
        StudyTools.handleGeneration(
            'generate-analogy-btn',
            'analogy-output',
            'analogy',
            () => {
                const concept = document.getElementById('analogy-concept').value.trim();
                if (!concept) { Toast.show('Please enter a concept', 'error'); return null; }
                const tone = document.getElementById('analogy-tone').value;
                return `Explain the concept "${concept}" using a creative analogy. Tone: ${tone}.`;
            },
            () => document.getElementById('analogy-concept').value
        );
    },

    setupFileUpload: (mode) => {
        const fileInput = document.getElementById(`${mode}-file-input`);
        const uploadBtn = document.getElementById(`${mode}-upload-btn`);
        const clearBtn = document.getElementById(`${mode}-clear-file-btn`);
        const nameDisplay = document.getElementById(`${mode}-file-name`);

        // Target text areas where content goes
        const targetIds = {
            'teacher': 'teach-topic',
            'questions': 'question-topic', // Questions uses this as dataset store too
            'summarizer': 'text-to-summarize',
            'notes': 'raw-notes'
        };

        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => fileInput.click());

            fileInput.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                DOM.setLoading(uploadBtn, null, true, 'Processing...');
                try {
                    const text = await FileProcessor.processFile(file);

                    // Specific logic for Teacher and Questions mode store in dataset, others populate textarea
                    if (mode === 'teacher' || mode === 'questions') {
                        fileInput.dataset.content = text;
                        Toast.show(`Loaded ${file.name} for context.`, 'success');
                    } else {
                        const target = document.getElementById(targetIds[mode]);
                        if (target) target.value = text;
                    }

                    nameDisplay.textContent = `📄 ${file.name}`;
                    if (clearBtn) clearBtn.classList.remove('hidden');

                } catch (error) {
                    Toast.show(error.message, 'error');
                } finally {
                    DOM.setLoading(uploadBtn, null, false);
                    uploadBtn.innerHTML = `<i class="fas fa-upload line-through"></i> Processed`;
                }
            });

            if (clearBtn) {
                clearBtn.addEventListener('click', () => {
                    fileInput.value = '';
                    delete fileInput.dataset.content;
                    nameDisplay.textContent = '';
                    clearBtn.classList.add('hidden');
                    uploadBtn.innerHTML = `<i class="fas fa-upload"></i> Upload PDF, HTML, or Word`;

                    if (mode !== 'teacher' && mode !== 'questions') {
                        const target = document.getElementById(targetIds[mode]);
                        if (target) target.value = '';
                    }
                });
            }
        }
    }
};
