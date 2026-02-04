/**
 * ui/modal.js
 * Handles modal visibility toggles.
 */

export const Modal = {
    toggle: (modalId, show) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = show ? 'flex' : 'none';
        }
    },

    setup: () => {
        // Close modals when clicking outside
        document.querySelectorAll('.fixed.inset-0').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });

        // Setup close buttons
        document.querySelectorAll('[id^="close-"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.fixed');
                if (modal) modal.style.display = 'none';
            });
        });
    }
};
