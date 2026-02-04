/**
 * ui/toast.js
 * Manages toast notifications for user feedback.
 */

export const Toast = {
    element: document.getElementById('toast-message'),

    /**
     * Show a toast message.
     * @param {string} message - The message to display.
     * @param {string} type - 'info', 'success', 'error'
     */
    show: (message, type = 'info') => {
        const icons = {
            info: 'info-circle',
            success: 'check-circle',
            error: 'exclamation-triangle'
        };
        const typeClass = `${type}-message`; // CSS classes defined in components.css
        const icon = icons[type] || icons.info;

        // Create notification provided the element exists
        const toastEl = document.getElementById('toast-message');
        if (!toastEl) return;

        toastEl.innerHTML = `
            <div class="glass-effect flex items-center p-4 rounded-lg shadow-lg text-white border-l-4 border-${getTypeColor(type)}">
                <i class="fas fa-${icon} mr-3 text-${getTypeColor(type)} text-xl"></i>
                <p class="font-medium">${message}</p>
            </div>
        `;

        // Animate in
        toastEl.style.transform = 'translateX(0)';

        // Auto dismiss
        setTimeout(() => {
            toastEl.style.transform = 'translateX(150%)';
        }, 5000);
    }
};

function getTypeColor(type) {
    if (type === 'success') return 'emerald-400';
    if (type === 'error') return 'red-400';
    return 'blue-400';
}
