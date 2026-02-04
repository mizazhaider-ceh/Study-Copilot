/**
 * main.js
 * Application Entry Point.
 * Bootstraps services, UI, and features.
 */

import { BRANDING, CONSTANTS } from './config.js';
import { State } from './state.js';
import { ApiService } from './services/api.js';
import { StorageService } from './services/storage.js';

// UI Modules
import { Modal } from './ui/modal.js';
import { Toast } from './ui/toast.js';
import { ThemeManager } from './ui/theme.js';
import { DOM } from './ui/dom.js';

// Features
import { Chatbot } from './features/chatbot.js';
import { HistoryFeature } from './features/history.js';
import { ProgressTracker } from './features/progress.js';
import { StudyTools } from './features/tools.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Systems
    ThemeManager.init();
    Modal.setup();
    HistoryFeature.init();
    Chatbot.init();
    ProgressTracker.init();
    StudyTools.init();

    // Verify PDF.js Worker
    if (typeof pdfjsLib !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }

    // Setup Global Event Listeners
    setupNavigation();
    setupSettings();
    setupAbout();

    // Check initial API status & Mode
    const initialState = State.getState();
    updateApiStatusDisplay(initialState);

    // Only open API modal if NO keys are configured and NOT in demo mode
    // Direct check against storage to avoid any state initialization races
    const hasCerebras = StorageService.get(CONSTANTS.STORAGE_KEYS.CEREBRAS_KEY);
    const hasGemini = StorageService.get(CONSTANTS.STORAGE_KEYS.GEMINI_KEY);
    const isDemo = StorageService.get('isDemo');

    console.log('Startup Persistence Check:', { hasCerebras: !!hasCerebras, hasGemini: !!hasGemini, isDemo });

    // Pre-fill inputs if keys exist (so user sees them if they open settings)
    const cerebrasInput = document.getElementById('cerebras-api-key-input');
    const geminiInput = document.getElementById('gemini-api-key-input');
    if (cerebrasInput && hasCerebras) cerebrasInput.value = hasCerebras;
    if (geminiInput && hasGemini) geminiInput.value = hasGemini;

    if (!hasCerebras && !hasGemini && !isDemo) {
        console.log('No keys found. Opening Setup Modal.');
        setTimeout(() => Modal.toggle('api-modal', true), 500);
    } else {
        console.log('Keys found in storage (or Demo Mode). Auto-connecting...');

        // Hide modal explicitly in case it was open
        Modal.toggle('api-modal', false);

        // If not in demo mode, effectively "re-connect" to update state/UI to green
        if (!isDemo) {
            // We can optionally validate here, but for speed we just assume valid if in storage
            // The existing updateApiStatusDisplay will handle the header color based on State
        }
    }
});

function setupNavigation() {
    // Mode Switching
    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = btn.dataset.mode;

            // UI Update
            document.querySelectorAll('.feature-card').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            document.querySelectorAll('.mode-transition').forEach(el => el.classList.add('hidden'));
            const target = document.getElementById(`${mode}-mode`);
            if (target) target.classList.remove('hidden');

            State.setState({ currentMode: mode });

            // Persist for page refresh
            sessionStorage.setItem('currentMode', mode);
        });
    });

    // Restore Mode on Load (if exists in session)
    const savedMode = sessionStorage.getItem('currentMode');
    if (savedMode) {
        // Use a small timeout to ensure DOM is ready or just click
        setTimeout(() => {
            document.querySelector(`[data-mode="${savedMode}"]`)?.click();
        }, 0);
    }

    // Modals
    document.getElementById('settings-btn')?.addEventListener('click', () => Modal.toggle('settings-modal', true));
    document.getElementById('show-history-btn')?.addEventListener('click', () => {
        HistoryFeature.renderList();
        Modal.toggle('history-modal', true);
    });

    // About Modal
    document.getElementById('about-btn')?.addEventListener('click', () => Modal.toggle('about-modal', true));
    document.getElementById('close-about-btn')?.addEventListener('click', () => Modal.toggle('about-modal', false));
}

function setupSettings() {
    // Connect API Button
    const connectBtn = document.getElementById('connect-api-btn');

    // Model Selector Logic
    const modelSelect = document.getElementById('model-select');
    if (modelSelect) {
        // Populate Dropdown
        CONSTANTS.MODELS.forEach(model => {
            const option = document.createElement('option');
            option.value = model.id;

            let label = model.name;
            if (model.recommended) label += ' ⭐';
            else if (model.type === 'preview') label += ' (Preview)';

            option.textContent = label;

            // Fix for dark mode visibility in dropdowns
            option.style.backgroundColor = '#1f2937'; // Dark gray
            option.style.color = '#ffffff';

            modelSelect.appendChild(option);
        });

        // Set Initial Value
        const currentModel = State.getState().selectedModel;
        if (currentModel) modelSelect.value = currentModel;

        // Handle Change
        modelSelect.addEventListener('change', (e) => {
            const selectedId = e.target.value;
            State.setState({ selectedModel: selectedId });

            // Update Description
            const modelData = CONSTANTS.MODELS.find(m => m.id === selectedId);
            const descEl = document.getElementById('model-desc');
            if (descEl && modelData) {
                descEl.textContent = `Type: ${modelData.type} | Speed: ${modelData.speed}`;
                if (modelData.recommended) descEl.classList.add('text-emerald-400');
                else descEl.classList.remove('text-emerald-400');
            }
        });

        // Trigger generic "change" to set initial description
        modelSelect.dispatchEvent(new Event('change'));
    }

    if (connectBtn) {
        connectBtn.addEventListener('click', async () => {
            const cerebrasKey = document.getElementById('cerebras-api-key-input').value.trim();
            const geminiKey = document.getElementById('gemini-api-key-input').value.trim();

            if (!cerebrasKey && !geminiKey) {
                Toast.show('Please enter at least one API key.', 'error');
                return;
            }

            const originalText = connectBtn.innerHTML;
            connectBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Connecting...';
            connectBtn.disabled = true;

            let connected = [];
            let errors = [];

            // Try Cerebras
            if (cerebrasKey) {
                try {
                    await ApiService.Cerebras.connect(cerebrasKey);
                    connected.push('cerebras');
                } catch (e) {
                    errors.push(`Cerebras: ${e.message}`);
                }
            }

            // Try Gemini
            if (geminiKey) {
                try {
                    await ApiService.Gemini.connect(geminiKey);
                    connected.push('gemini');
                } catch (e) {
                    errors.push(`Gemini: ${e.message}`);
                }
            }

            // Update State
            if (connected.length > 0) {
                State.setState({
                    apiKeys: {
                        cerebras: connected.includes('cerebras') ? cerebrasKey : null,
                        gemini: connected.includes('gemini') ? geminiKey : null
                    },
                    activeProvider: connected.includes('cerebras') ? 'cerebras' : 'gemini',
                    isDemo: false
                });

                Toast.show(`Connected: ${connected.join(' & ')}`, 'success');
                Modal.toggle('api-modal', false);
            } else {
                Toast.show(`Connection Failed. ${errors.join('. ')}`, 'error');
            }

            connectBtn.innerHTML = originalText;
            connectBtn.disabled = false;
        });
    }

    // Demo Mode
    document.getElementById('demo-mode-btn')?.addEventListener('click', () => {
        State.setState({ isDemo: true });
        Toast.show('Demo Mode Activated', 'info');
        Modal.toggle('api-modal', false);
    });

    // Theme Grid Buttons
    const themeBtns = document.querySelectorAll('[data-theme-btn]');
    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            themeBtns.forEach(b => {
                b.classList.remove('ring-2', 'ring-white', 'scale-105');
                b.querySelector('span').classList.remove('text-accent');
            });

            // Add active state to clicked
            btn.classList.add('ring-2', 'ring-white', 'scale-105');

            // Set Theme
            ThemeManager.setTheme(btn.dataset.themeBtn);
        });
    });

    // Set initial active state
    const currentTheme = StorageService.get(CONSTANTS.STORAGE_KEYS.THEME, 'glass');
    const activeBtn = document.querySelector(`[data-theme-btn="${currentTheme}"]`);
    if (activeBtn) activeBtn.classList.add('ring-2', 'ring-white', 'scale-105');

    // Subscribe to state to update Header Status
    State.subscribe(updateApiStatusDisplay);

    // Change API Key Button
    document.getElementById('change-api-key-btn')?.addEventListener('click', () => {
        Modal.toggle('settings-modal', false);
        Modal.toggle('api-modal', true);
    });
}

function setupAbout() {
    // Inject About content from Config
    const aboutContent = document.getElementById('about-content');
    if (aboutContent) {
        const { creator, project, appName, version } = BRANDING;

        aboutContent.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
                <!-- Left Column: Creator Profile -->
                <div class="md:col-span-5 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-6">
                    <div class="relative w-32 h-32 mx-auto md:mx-0 mb-6 group">
                        <div class="absolute inset-0 bg-emerald-500 rounded-full blur opacity-40 group-hover:opacity-60 transition-opacity"></div>
                        <img src="images/profile.png" alt="${creator.name}" 
                             class="relative w-full h-full rounded-full border-4 border-black/40 shadow-2xl object-cover hidden"
                             onload="this.classList.remove('hidden'); this.nextElementSibling.classList.add('hidden')"
                             onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden')">
                        <img src="${creator.avatar}" alt="${creator.name}" 
                             class="relative w-full h-full rounded-full border-4 border-black/40 shadow-2xl object-cover">
                        <span class="absolute bottom-0 right-0 bg-emerald-500 text-black text-xs font-bold px-2 py-1 rounded-full border border-black shadow-lg">
                            ${creator.alias}
                        </span>
                    </div>

                    <h2 class="text-3xl font-bold text-white mb-1">${creator.name}</h2>
                    <p class="text-emerald-400 font-medium mb-4">${creator.role}</p>
                    
                    <div class="space-y-3 text-sm text-white/80 mb-6">
                        <div class="flex items-center justify-center md:justify-start gap-2">
                            <i class="fas fa-briefcase text-emerald-500/80"></i>
                            <span>${creator.company}</span>
                        </div>
                        <div class="flex items-center justify-center md:justify-start gap-2">
                             <i class="fas fa-university text-emerald-500/80"></i>
                            <span>${creator.education}</span>
                        </div>
                         ${Object.entries(creator.params).map(([key, val]) => `
                            <div class="flex items-center justify-center md:justify-start gap-2">
                                <i class="fas fa-star text-emerald-500/80"></i>
                                <span>${val}</span>
                            </div>
                        `).join('')}
                    </div>

                    <div class="flex flex-wrap justify-center md:justify-start gap-2">
                         ${creator.skills.map(skill => `
                            <span class="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-emerald-300">
                                ${skill}
                            </span>
                        `).join('')}
                    </div>
                </div>

                <!-- Right Column: Project Info -->
                <div class="md:col-span-7 flex flex-col justify-center">
                    <div class="mb-8">
                         <div class="flex items-center gap-3 mb-4">
                            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center shadow-lg overflow-hidden relative">
                                <img src="images/logo.png" alt="Logo" class="w-full h-full object-cover hidden"
                                     onload="this.classList.remove('hidden'); this.nextElementSibling.classList.add('hidden')"
                                     onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden')">
                                <i class="fas fa-graduation-cap text-black font-bold"></i>
                            </div>
                            <h3 class="text-2xl font-bold text-white">${appName} <span class="text-white/30 text-sm font-normal ml-2">v${version}</span></h3>
                        </div>
                        
                        <p class="text-white/90 text-lg leading-relaxed mb-6">
                            ${project.description}
                        </p>

                        <div class="bg-white/5 rounded-xl p-5 border border-white/10 mb-6">
                             <h4 class="text-emerald-400 font-bold mb-2 uppercase text-xs tracking-wider">Mission</h4>
                             <p class="text-white/80 italic">"${project.mission}"</p>
                        </div>

                         <div class="bg-emerald-500/10 rounded-xl p-5 border border-emerald-500/20">
                             <h4 class="text-emerald-400 font-bold mb-2 uppercase text-xs tracking-wider">Why I Built This</h4>
                             <p class="text-white/80 text-sm">${project.whyBuilt}</p>
                        </div>
                    </div>

                    <div class="mt-auto text-right">
                         <p class="text-white/20 text-xs font-mono">Designed & Developed by MIHx0</p>
                    </div>
                </div>
            </div>
        `;
    }
}

function updateApiStatusDisplay(state) {
    const statusEl = document.getElementById('api-status');
    const textEl = document.getElementById('status-text');

    if (!statusEl || !textEl) return;

    if (state.isDemo) {
        statusEl.className = 'api-status connected bg-blue-500/20 text-blue-300 border border-blue-500/50';
        textEl.textContent = 'Demo Mode';
    } else if (state.activeProvider === 'cerebras') {
        statusEl.className = 'api-status connected bg-purple-500/20 text-purple-300 border border-purple-500/50';
        textEl.textContent = 'Cerebras AI';
    } else if (state.activeProvider === 'gemini') {
        statusEl.className = 'api-status connected bg-emerald-500/20 text-emerald-300 border border-emerald-500/50';
        textEl.textContent = 'Gemini AI';
    } else {
        statusEl.className = 'api-status disconnected bg-red-500/20 text-red-300 border border-red-500/50';
        textEl.textContent = 'Disconnected';

        // Open modal if disconnected and not recently closed?
        // Logic to open modal if nothing configured could go here
    }
}
