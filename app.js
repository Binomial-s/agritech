// app.js - Main Application Orchestrator

const app = {
    currentView: 'home',

    init: function() {
        console.log("Kisan Sathi Initializing...");
        
        // Initialize Modules
        i18n.init();
        ui.init();
        calendarApi.init();
        communityApi.init();
        
        // Mock Model prep (silent background load)
        mlModel.init();
        
        // Register Service Worker for PWA
        this.registerSW();
    },

    switchView: function(viewId) {
        if (this.currentView === viewId) return;
        
        // Hide current
        document.getElementById(`view-${this.currentView}`).classList.remove('active');
        document.getElementById(`view-${this.currentView}`).classList.add('hidden');
        
        // Show new
        document.getElementById(`view-${viewId}`).classList.remove('hidden');
        document.getElementById(`view-${viewId}`).classList.add('active');
        
        // Update Bottom Nav
        document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
        if (viewId === 'home') document.querySelectorAll('.nav-item')[0].classList.add('active');
        if (viewId === 'market') document.querySelectorAll('.nav-item')[1].classList.add('active');
        // 'scan' uses the middle fab button [2]
        if (viewId === 'calendar') document.querySelectorAll('.nav-item')[3].classList.add('active');
        if (viewId === 'community') document.querySelectorAll('.nav-item')[4].classList.add('active');

        this.currentView = viewId;

        // View-specific logic
        if (viewId === 'market') {
            marketApi.init(); // Fetch data and render map
        }
        
        // Scroll to top
        document.querySelector('.content-scroll').scrollTop = 0;
    },

    openSos: function() {
        document.getElementById('sos-modal').classList.remove('hidden');
    },

    closeSos: function() {
        document.getElementById('sos-modal').classList.add('hidden');
    },

    confirmSos: function() {
        // Mock sending SOS
        const btn = document.querySelector('.btn-danger');
        btn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> Sending...`;
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = `<i class="ri-check-line"></i> Alert Sent`;
            btn.style.background = "var(--success)";
            
            setTimeout(() => {
                this.closeSos();
                // Reset
                btn.innerHTML = `Send Alert`;
                btn.style.background = "var(--danger)";
                btn.disabled = false;
            }, 1500);
        }, 1500);
    },

    registerSW: function() {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js').then(registration => {
                    console.log('SW registered: ', registration.scope);
                }).catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
            });
        }
    }
};

// Boot App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
