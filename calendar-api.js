// calendar-api.js - Crop Calendar Logic

const calendarApi = {
    init: function() {
        this.renderWeather();
        this.renderMonthCalendar();
        this.renderTasks();
        this.bindEvents();
    },

    bindEvents: function() {
        const tabs = document.querySelectorAll('.calendar-tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                document.getElementById('cal-weather').classList.add('hidden');
                document.getElementById('cal-month').classList.add('hidden');
                document.getElementById('cal-tasks').classList.add('hidden');
                
                tab.classList.add('active');
                const targetId = tab.getAttribute('data-target');
                document.getElementById(targetId).classList.remove('hidden');
                document.getElementById(targetId).classList.add('active');
            });
        });
    },

    renderWeather: function() {
        const container = document.getElementById('cal-weather');
        // 7 day mock forecast
        const days = ['Today', 'Tomorrow', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const conditions = [
            { icon: 'ri-sun-fill', color: '#F59E0B', rain: '0%', temp: '32° / 22°' },
            { icon: 'ri-showers-fill', color: '#3B82F6', rain: '80%', temp: '28° / 21°' },
            { icon: 'ri-cloudy-fill', color: '#6B7280', rain: '20%', temp: '29° / 20°' },
            { icon: 'ri-sun-fill', color: '#F59E0B', rain: '10%', temp: '31° / 21°' },
            { icon: 'ri-sun-fill', color: '#F59E0B', rain: '0%', temp: '33° / 23°' },
            { icon: 'ri-cloud-windy-fill', color: '#6B7280', rain: '5%', temp: '30° / 21°' },
            { icon: 'ri-sun-fill', color: '#F59E0B', rain: '0%', temp: '32° / 22°' },
        ];

        let html = `<div class="glass-card mb-4" style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.05)); border-color: rgba(59, 130, 246, 0.2);">
            <div style="display:flex; gap: 1rem; align-items:flex-start;">
                <i class="ri-information-fill" style="color: var(--info); font-size: 1.5rem;"></i>
                <div>
                    <h4 style="color: var(--info); margin-bottom: 0.25rem;" data-i18n="weather_advisory">Weather Advisory</h4>
                    <p style="font-size: 0.85rem; color: var(--text-main);" data-i18n="spray_warning">Rain expected tomorrow. Delay pesticide spray by 48 hours to prevent wash-off.</p>
                </div>
            </div>
        </div>
        <div class="glass-card">`;

        days.forEach((day, i) => {
            const cond = conditions[i];
            const dayKey = i === 0 ? 'day_today' : (i === 1 ? 'day_tomorrow' : `day_d${i}`);
            html += `
            <div class="forecast-row">
                <div class="forecast-day" data-i18n="${dayKey}">${day}</div>
                <div class="forecast-icon"><i class="${cond.icon}" style="color: ${cond.color}"></i></div>
                <div class="forecast-rain"><i class="ri-drop-fill"></i> ${cond.rain}</div>
                <div class="forecast-temps">${cond.temp}</div>
            </div>`;
        });
        html += `</div>`;
        container.innerHTML = html;
    },

    renderMonthCalendar: function() {
        const container = document.getElementById('cal-month');
        const daysInMonth = 30; // Mock 30 day month
        const startDay = 2; // Starts on Wed
        
        let html = `<div class="glass-card">
            <h4 style="text-align:center; margin-bottom: 1rem;" data-i18n="month_current">November 2026</h4>
            <div class="calendar-grid">
                <div class="cal-day-header">M</div><div class="cal-day-header">T</div><div class="cal-day-header">W</div><div class="cal-day-header">T</div><div class="cal-day-header">F</div><div class="cal-day-header">S</div><div class="cal-day-header">S</div>`;
        
        // Empty slots
        for(let i=0; i<startDay; i++) {
            html += `<div class="cal-day empty"></div>`;
        }

        const today = 15;
        const sowDays = [5, 6, 7];
        const irrigateDays = [12, 19, 26];
        const harvestDays = [28, 29, 30];

        for(let i=1; i<=daysInMonth; i++) {
            let classes = "cal-day";
            if(i === today) classes += " today";
            if(sowDays.includes(i)) classes += " sow";
            if(irrigateDays.includes(i)) classes += " irrigate";
            if(harvestDays.includes(i)) classes += " harvest";

            html += `<div class="${classes}">${i}</div>`;
        }

        html += `</div>
            <div class="cal-legend">
                <div class="legend-item"><div class="legend-dot" style="background:var(--info)"></div> <span data-i18n="leg_sow">Sow Phase</span></div>
                <div class="legend-item"><div class="legend-dot" style="background:var(--success)"></div> <span data-i18n="leg_irrigate">Irrigate</span></div>
                <div class="legend-item"><div class="legend-dot" style="background:var(--warning)"></div> <span data-i18n="leg_harvest">Harvest</span></div>
            </div>
        </div>`;
        container.innerHTML = html;
    },

    renderTasks: function() {
        const container = document.getElementById('cal-tasks');
        const html = `
            <div class="task-item" style="border-left: 4px solid var(--danger)">
                <div class="task-icon" style="background: rgba(239, 68, 68, 0.1); color: var(--danger);"><i class="ri-bug-fill"></i></div>
                <div class="task-content">
                    <div class="task-title" data-i18n="task_1_title">Spray Fungicide</div>
                    <div class="task-desc" data-i18n="task_1_desc">Apply protective layer before tomorrow's rain.</div>
                </div>
                <div class="task-badge" style="background: var(--danger); color: white;" data-i18n="urgent">Urgent</div>
            </div>

            <div class="task-item" style="border-left: 4px solid var(--warning)">
                <div class="task-icon" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);"><i class="ri-plant-fill"></i></div>
                <div class="task-content">
                    <div class="task-title" data-i18n="task_2_title">Check Soil Moisture</div>
                    <div class="task-desc" data-i18n="task_2_desc">Verify field 2 drainage.</div>
                </div>
                <div class="task-badge" style="background: rgba(245, 158, 11, 0.2); color: var(--warning);" data-i18n="today">Today</div>
            </div>

            <div class="task-item" style="border-left: 4px solid var(--success)">
                <div class="task-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);"><i class="ri-money-rupee-circle-fill"></i></div>
                <div class="task-content">
                    <div class="task-title" data-i18n="task_3_title">Market Prep</div>
                    <div class="task-desc" data-i18n="task_3_desc">Prices peaking. Harvest batch 1.</div>
                </div>
                <div class="task-badge" style="background: rgba(16, 185, 129, 0.2); color: var(--success);" data-i18n="upcoming">Upcoming</div>
            </div>
        `;
        container.innerHTML = html;
    }
};
