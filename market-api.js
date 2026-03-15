// market-api.js - Map, Pricing, and Location Logic

const marketApi = {
    map: null,
    markers: [],
    
    // Default Meerut coords if geo fails
    defaultLat: 28.98,
    defaultLng: 77.71,
    currentLat: null,
    currentLng: null,

    // Mock Mandis near Meerut
    mockMandis: [
        { id: 1, name: "Meerut Mandi", lat: 28.9845, lng: 77.7130, dist: 2.1 },
        { id: 2, name: "Modinagar Mandi", lat: 28.8354, lng: 77.5816, dist: 24.5 },
        { id: 3, name: "Hapur Mandi", lat: 28.7306, lng: 77.7758, dist: 31.0 },
        { id: 4, name: "Muzaffarnagar Mandi", lat: 29.4727, lng: 77.7085, dist: 56.4 },
        { id: 5, name: "Sardhana Mandi", lat: 29.1450, lng: 77.6160, dist: 18.2 }
    ],

    // Mock pricing data Base (per quintal in INR)
    basePrices: {
        wheat: 2200,
        tomato: 1800,
        potato: 1200,
        rice: 3500,
        corn: 2100,
        onion: 2400
    },

    init: function() {
        this.getLocation();
    },

    getLocation: function() {
        const updateText = (text) => {
            document.getElementById('location-text').textContent = text;
        };

        if ("geolocation" in navigator) {
            updateText("Locating...");
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.currentLat = position.coords.latitude;
                    this.currentLng = position.coords.longitude;
                    updateText("Current Location");
                    this.fetchMarketData();
                },
                (error) => {
                    console.warn("Geolocation denied or failed. Using default Meerut coords.");
                    // Fallback to Meerut
                    this.currentLat = this.defaultLat;
                    this.currentLng = this.defaultLng;
                    updateText("Meerut, UP");
                    this.fetchMarketData();
                },
                { timeout: 5000 }
            );
        } else {
            this.currentLat = this.defaultLat;
            this.currentLng = this.defaultLng;
            updateText("Meerut, UP");
            this.fetchMarketData();
        }
    },

    generateMockPrices: function(cropType) {
        const base = this.basePrices[cropType] || 2000;
        
        return this.mockMandis.map(mandi => {
            // Randomize price slightly based on mandi
            const variation = (Math.random() * 0.15) - 0.05; // -5% to +10%
            const price = Math.round(base * (1 + variation));
            const trend = (Math.random() > 0.5) ? 'up' : 'down';
            
            return {
                ...mandi,
                price: price,
                trend: trend,
                trendValue: Math.round(Math.random() * 50) + 10 // Mock trend value
            };
        }).sort((a, b) => b.price - a.price); // Sort highest price first
    },

    fetchMarketData: function() {
        const selectedCrop = document.getElementById('crop-select').value;
        const prices = this.generateMockPrices(selectedCrop);
        
        this.updateMap(prices);
        this.renderPriceList(prices);
        this.updateChart(selectedCrop, prices[0].name); // Chart for top mandi
        this.bindCalculatorEvents(prices);
    },

    bindCalculatorEvents: function(prices) {
        const qtyCalc = document.getElementById('profit-qty');
        const costCalc = document.getElementById('profit-transport');
        
        const updateCalc = () => {
             this.renderPriceList(prices);
        };
        
        // Remove old listeners to prevent stacking
        qtyCalc.replaceWith(qtyCalc.cloneNode(true));
        costCalc.replaceWith(costCalc.cloneNode(true));
        
        document.getElementById('profit-qty').addEventListener('input', updateCalc);
        document.getElementById('profit-transport').addEventListener('input', updateCalc);
    },

    updateMap: function(prices) {
        if (!this.map) {
            // Initialize map only when visible or needed
            this.map = L.map('leaflet-map').setView([this.currentLat, this.currentLng], 9);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(this.map);
        } else {
            this.map.setView([this.currentLat, this.currentLng], 9);
        }

        // Clear existing markers
        this.markers.forEach(m => this.map.removeLayer(m));
        this.markers = [];

        // Add user location marker
        const userIcon = L.divIcon({
            html: '<i class="ri-user-location-fill" style="color: #2E7D32; font-size: 24px;"></i>',
            className: 'custom-div-icon',
            iconSize: [24, 24],
            iconAnchor: [12, 24]
        });
        
        const userMarker = L.marker([this.currentLat, this.currentLng], {icon: userIcon})
            .addTo(this.map)
            .bindPopup("Your Location");
        this.markers.push(userMarker);

        // Add Mandi markers
        prices.forEach(mandi => {
            const color = mandi.price === prices[0].price ? '#F57F17' : '#1F2937'; // Highlight best
            const iconHtml = `<div style="background-color: ${color}; color: white; padding: 4px 8px; border-radius: 12px; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.2); white-space: nowrap;">
                ₹${mandi.price}
            </div>`;
            
            const priceIcon = L.divIcon({
                html: iconHtml,
                className: 'custom-price-icon',
                iconAnchor: [20, 15] // roughly center bottom
            });

            const marker = L.marker([mandi.lat, mandi.lng], {icon: priceIcon})
                .addTo(this.map)
                .bindPopup(`<strong>${mandi.name}</strong><br>₹${mandi.price} / qtl<br>${mandi.dist} km away`);
            
            this.markers.push(marker);
        });

        // setTimeout to fix Leaflet render bug when container is initially hidden
        setTimeout(() => {
            this.map.invalidateSize();
        }, 100);
    },

    renderPriceList: function(prices) {
        const container = document.getElementById('price-container');
        container.innerHTML = '';
        
        // Get calc inputs
        const qtyCalc = parseInt(document.getElementById('profit-qty').value) || 10;
        const costCalc = parseInt(document.getElementById('profit-transport').value) || 500;

        if (prices.length > 0) {
            // Update Best Price Alert
            const topMandi = prices[0];
            document.getElementById('best-mandi-text').innerHTML = `<strong>${topMandi.name}</strong> is offering <strong>₹${topMandi.price} / qtl</strong> today. Consider selling!`;
        }

        prices.forEach((mandi, index) => {
            const isTop = index === 0;
            const trendIcon = mandi.trend === 'up' ? 'ri-arrow-up-line' : 'ri-arrow-down-line';
            const trendClass = mandi.trend === 'up' ? 'up' : 'down';
            const borderStyle = isTop ? 'border: 2px solid var(--secondary); background: #FFFDE7;' : '';

            // Calculate Profit
            const totalRevenue = mandi.price * qtyCalc;
            const distFactor = mandi.dist > 10 ? (mandi.dist / 10) : 1; // Increase cost slightly for distance
            const targetTransportCost = Math.round(costCalc * distFactor);
            const netProfit = totalRevenue - targetTransportCost;
            const profitStr = netProfit > 0 ? `+₹${netProfit.toLocaleString()}` : `-₹${Math.abs(netProfit).toLocaleString()}`;
            const profitColor = netProfit > 0 ? 'var(--success)' : 'var(--danger)';

            const card = document.createElement('div');
            card.className = 'mandi-card';
            card.style = borderStyle;
            
            card.innerHTML = `
                <div class="mandi-info" style="flex: 1;">
                    <h4 style="display:flex; justify-content:space-between;">
                        <span>${mandi.name} ${isTop ? '<i class="ri-star-fill" style="color:var(--secondary); font-size:12px"></i>' : ''}</span>
                    </h4>
                    <p><i class="ri-route-line"></i> ${mandi.dist} km away <span style="margin-left:8px; color:var(--info);">Net: <strong style="color:${profitColor}">${profitStr}</strong></span></p>
                </div>
                <div class="mandi-price" style="min-width: 80px;">
                    <span class="price">₹${mandi.price}</span>
                    <span class="trend ${trendClass}">
                        ${trendIcon} ₹${mandi.trendValue}
                    </span>
                </div>
            `;
            container.appendChild(card);
        });
    },

    updateChart: function(cropType, mandiName) {
        const canvas = document.getElementById('priceChart');
        if (!canvas) return;

        // Generate 7 day mock data
        const base = this.basePrices[cropType] || 2000;
        const labels = ['Day -6', 'Day -5', 'Day -4', 'Day -3', 'Day -2', 'Yesterday', 'Today'];
        const data = Array(7).fill(0).map((_, i) => {
            // Add slight upward or downward trend plus random noise
            return Math.round(base - (6-i)*(base*0.01) + (Math.random()*100 - 50));
        });

        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        const ctx = canvas.getContext('2d');
        this.chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: `${cropType.toUpperCase()} Price at ${mandiName} (₹/qtl)`,
                    data: data,
                    borderColor: '#2E7D32',
                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#F57F17',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // Hide legend to save space
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }
};
