// ui-components.js - UI State & Event Handling

const ui = {
    init: function() {
        this.bindEvents();
        // Load initial state
        document.getElementById('alert-container').innerHTML = `
            <div class="alert-item warning">
                <i class="ri-alert-fill"></i>
                <div data-i18n="alert_1">${i18n.getText('alert_1')}</div>
            </div>
            <div class="alert-item danger">
                <i class="ri-rainy-fill"></i>
                <div data-i18n="alert_2">${i18n.getText('alert_2')}</div>
            </div>
        `;

        // Weather Banner Mock Delay
        setTimeout(() => {
            const banner = document.getElementById('weather-banner');
            banner.classList.remove('hidden');
            setTimeout(() => { banner.style.transform = "translateY(0)"; }, 50);
        }, 2000);
    },

    bindEvents: function() {
        // Translation Toggle
        document.getElementById('lang-toggle').addEventListener('click', () => {
            i18n.toggle();
            // Re-render strings that aren't purely data-i18n based (like map popups if open)
            if (app.currentView === 'market') {
                marketApi.fetchMarketData(); // Hack to refresh map tooltips with new lang if needed
            }
        });

        // Weather Toggle
        document.getElementById('weather-btn').addEventListener('click', () => {
            const banner = document.getElementById('weather-banner');
            banner.classList.toggle('hidden');
        });

        // SOS Button
        document.getElementById('sos-btn').addEventListener('click', () => {
            app.openSos();
        });

        // Camera Input Processing
        const imageInput = document.getElementById('image-upload');
        const cameraFrame = document.getElementById('camera-frame');
        const previewImage = document.getElementById('preview-image');
        const analyzeBtn = document.getElementById('analyze-btn');

        cameraFrame.addEventListener('click', () => {
            imageInput.click();
        });

        imageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewImage.src = e.target.result;
                    previewImage.classList.remove('hidden');
                    
                    cameraFrame.style.border = "none";
                    cameraFrame.querySelector('.upload-icon').classList.add('hidden');
                    cameraFrame.querySelector('p').classList.add('hidden');

                    analyzeBtn.classList.remove('disabled');
                    analyzeBtn.disabled = false;
                    
                    // Reset results
                    document.getElementById('scan-results').classList.add('hidden');
                };
                reader.readAsDataURL(file);
            }
        });

        // Analyze Button
        analyzeBtn.addEventListener('click', async () => {
            if (analyzeBtn.classList.contains('disabled')) return;
            
            // Show loading state
            const originalText = analyzeBtn.innerHTML;
            analyzeBtn.innerHTML = `<i class="ri-loader-4-line ri-spin"></i> <span data-i18n="status_locating">${i18n.getText('status_locating')}</span>`;
            analyzeBtn.classList.add('disabled');
            analyzeBtn.disabled = true;

            try {
                // Get selected crop
                const cropType = document.getElementById('scan-crop-type').value;
                // Call TF Model
                const result = await mlModel.predict(previewImage, cropType);
                ui.showScanResults(result);
            } catch (err) {
                console.error("Scan Error:", err);
                alert("Error analyzing image");
            } finally {
                analyzeBtn.innerHTML = originalText;
                analyzeBtn.classList.remove('disabled');
                analyzeBtn.disabled = false;
            }
        });

        // Play Advice Audio
        document.getElementById('play-advice-btn').addEventListener('click', () => {
            const adviceKey = document.getElementById('disease-name').dataset.adviceKey;
            if(adviceKey) i18n.speak(adviceKey);
        });

        // Market Tab Switching
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active from all
                tabs.forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
                
                // Add active to clicked
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-target');
                document.getElementById(targetId).classList.remove('hidden');

                // Trigger map resize if map tab activated
                if (targetId === 'mandi-map' && marketApi.map) {
                    setTimeout(() => marketApi.map.invalidateSize(), 150);
                }
            });
        });

        // Market Select Refresh
        document.getElementById('crop-select').addEventListener('change', () => {
            marketApi.fetchMarketData();
        });

        // Market Location Refresh
        document.getElementById('refresh-location').addEventListener('click', () => {
            marketApi.getLocation();
        });
    },

    showScanResults: function(result) {
        const resultsCard = document.getElementById('scan-results');
        const statusIndicator = document.getElementById('disease-status-indicator');
        const diseaseNameEl = document.getElementById('disease-name');
        const adviceEl = document.getElementById('disease-advice');
        
        // New elements
        const severityBadge = document.getElementById('disease-severity');
        const confidenceText = document.getElementById('disease-confidence-text');
        const confidenceBar = document.getElementById('disease-confidence-bar');

        // Reset classes
        statusIndicator.className = 'disease-status';
        severityBadge.className = '';

        if (result.className === 'Healthy') {
            statusIndicator.classList.add('healthy');
        } else {
            statusIndicator.classList.add('disease');
        }
        
        // Severity
        if (result.severity === 'low') {
            severityBadge.classList.add('badge-low');
            severityBadge.setAttribute('data-i18n', 'severity_low');
        } else if (result.severity === 'medium') {
            severityBadge.classList.add('badge-medium');
            severityBadge.setAttribute('data-i18n', 'severity_medium');
        } else {
            severityBadge.classList.add('badge-high');
            severityBadge.setAttribute('data-i18n', 'severity_high');
        }

        // Store advice key for audio play
        diseaseNameEl.dataset.adviceKey = result.adviceKey;
        
        diseaseNameEl.textContent = result.className;
        
        // Confidence Bar Animation
        const confPercent = Math.round(result.probability * 100);
        confidenceText.textContent = `${confPercent}%`;
        confidenceBar.style.width = '0%';
        setTimeout(() => {
            confidenceBar.style.width = `${confPercent}%`;
        }, 100);

        // Get translation key for advice
        const adviceKey = result.adviceKey;
        adviceEl.setAttribute('data-i18n', adviceKey);
        
        // Apply translations to refresh UI
        i18n.applyTranslations();

        resultsCard.classList.remove('hidden');
        resultsCard.scrollIntoView({ behavior: 'smooth' });
    }
};
