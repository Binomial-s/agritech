// i18n.js - Enhanced Localization System

const translations = {
    en: {
        greeting: "Welcome, Farmer",
        hero_sub: "How can we help your crops today?",
        scan_crop: "Scan Crop",
        scan_desc: "Instant disease detection",
        market_prices: "Market Prices",
        market_desc: "Live mandi rates",
        local_alerts: "Local Alerts",
        upload_prompt: "Tap to upload leaf photo",
        analyze: "Analyze Image",
        expert_advice: "Expert Advice",
        check_prices_now: "Check Market Prices Now ->",
        nav_home: "Home",
        nav_market: "Market",
        nav_calendar: "Calendar",
        nav_community: "Community",
        emergency_sos: "Emergency SOS",
        sos_desc: "This will send your location and an alert to nearby community farmers and local authorities.",
        sell_now: "Sell Now Alert!",
        price_trend: "7-Day Price Trend",
        weather_rain: "Rain expected tomorrow. Good time to sow!",
        weather_clear: "Clear skies today. Perfect for harvesting.",
        
        // Crops
        select_crop_scan: "Select Crop Type",
        crop_wheat: "Wheat",
        crop_tomato: "Tomato",
        crop_potato: "Potato",
        crop_rice: "Rice",
        crop_corn: "Corn",
        crop_onion: "Onion",
        status_locating: "Locating...",
        
        // Advanced Scanner
        severity_low: "Low Severity",
        severity_medium: "Medium Severity",
        severity_high: "High Severity",
        confidence_score: "Confidence Score",
        
        // Market Profit
        profit_calc_title: "Expected Profit Calculator",
        qty_qtl: "Yield (Qtl)",
        transport_cost: "Transport (₹)",
        
        // Calendar
        crop_calendar: "Crop Calendar",
        tab_weather: "Weather",
        tab_calendar: "Calendar",
        tab_tasks: "Tasks",
        weather_advisory: "Weather Advisory",
        spray_warning: "Rain expected tomorrow. Delay pesticide spray by 48 hours to prevent wash-off.",
        day_today: "Today",
        day_tomorrow: "Tomorrow",
        day_wed: "Wed",
        day_thu: "Thu",
        day_fri: "Fri",
        day_sat: "Sat",
        day_sun: "Sun",
        month_current: "November 2026",
        leg_sow: "Sow Phase",
        leg_irrigate: "Irrigate",
        leg_harvest: "Harvest",
        task_1_title: "Spray Fungicide",
        task_1_desc: "Apply protective layer before tomorrow's rain.",
        task_2_title: "Check Soil Moisture",
        task_2_desc: "Verify field 2 drainage.",
        task_3_title: "Market Prep",
        task_3_desc: "Prices peaking. Harvest batch 1.",
        urgent: "Urgent",
        today: "Today",
        upcoming: "Upcoming",

        // Community
        kisan_helpline: "Kisan Helpline",
        expert_call: "Expert Call",
        pm_fasal: "PM Fasal Bima",
        report_disease: "Report Disease",
        forum_feed: "Farmer Forum",
        voice_post: "Post",
        recording: "Recording...",
        posted: "Posted!",
        
        // Forum Posts
        time_just_now: "Just now",
        time_2h_ago: "2h ago",
        time_5h_ago: "5h ago",
        time_1d_ago: "1d ago",
        voice_post_msg: "🎤 Voice message (0:03)",
        post_1: "Does anyone know what this white powder on my wheat is? Powdery mildew? Any organic sprays?",
        post_2: "Potato wholesale buying open till 8PM today. Good rates active.",
        post_3: "Used the Kisan Helpline yesterday for fertilizer subsidy query. Found them very helpful.",

        // Alerts & Advice
        alert_1: "<strong>Pest Warning:</strong> High risk of Fall Armyworm in your district this week.",
        alert_2: "<strong>Weather:</strong> Heavy unseasonal rain expected in 48 hours. Secure harvested crops.",
        
        // Disease Advice (Expanded 6 crops)
        advice_healthy: "Your crop is looking great! Maintain regular watering and standard nutrient management.",
        advice_blight: "Blight detected. Remove affected plant parts. Apply copper-based fungicide. Avoid overhead watering.",
        advice_rust: "Rust detected. Use resistant varieties next season. Apply appropriate triazole fungicides immediately.",
        advice_pest: "Pest damage visible. Use neem oil spray (10,000 ppm) or consult local agriculture officer.",
        advice_mildew: "Powdery Mildew detected. Apply sulfur-based fungicides and improve air circulation.",
        advice_smut: "Smut/Bunt detected. Remove infected earheads immediately. Use seed treatment next cycle.",
        advice_rot: "Bulb/Root Rot detected. Stop irrigation immediately to let soil dry. Improve field drainage."
    },
    hi: {
        greeting: "नमस्ते, किसान भाई",
        hero_sub: "आज हम आपकी फसल की कैसे मदद कर सकते हैं?",
        scan_crop: "फसल स्कैन करें",
        scan_desc: "तुरंत रोग की पहचान",
        market_prices: "बाजार भाव",
        market_desc: "लाइव मंडी रेट",
        local_alerts: "स्थानीय अलर्ट",
        upload_prompt: "पत्ती की फोटो अपलोड करने के लिए टैप करें",
        analyze: "छवि का विश्लेषण करें",
        expert_advice: "विशेषज्ञ की सलाह",
        check_prices_now: "अभी बाजार भाव देखें ->",
        nav_home: "होम",
        nav_market: "बाजार",
        nav_calendar: "कैलेंडर",
        nav_community: "समुदाय",
        emergency_sos: "आपातकालीन SOS",
        sos_desc: "यह आपकी लोकेशन और एक अलर्ट आसपास के किसानों और स्थानीय अधिकारियों को भेजेगा।",
        sell_now: "अभी बेचें अलर्ट!",
        price_trend: "7-दिन का मूल्य रुझान",
        weather_rain: "कल बारिश की उम्मीद है। बुवाई का अच्छा समय है!",
        weather_clear: "आज आसमान साफ है। कटाई के लिए उत्तम।",
        
        select_crop_scan: "फसल चुनें",
        crop_wheat: "गेहूँ",
        crop_tomato: "टमाटर",
        crop_potato: "आलू",
        crop_rice: "चावल / धान",
        crop_corn: "मक्का",
        crop_onion: "प्याज़",
        status_locating: "खोज रहा है...",

        severity_low: "कम गंभीरता",
        severity_medium: "मध्यम गंभीरता",
        severity_high: "उच्च गंभीरता",
        confidence_score: "सटीकता (Confidence)",
        
        profit_calc_title: "अनुमानित लाभ की गणना",
        qty_qtl: "मात्रा (क्विंटल)",
        transport_cost: "परिवहन खर्च (₹)",

        crop_calendar: "फसल कैलेंडर",
        tab_weather: "मौसम",
        tab_calendar: "कैलेंडर",
        tab_tasks: "कार्य",
        weather_advisory: "मौसम सलाह",
        spray_warning: "कल बारिश की संभावना है। दवा छिड़काव को 48 घंटे के लिए टाल दें।",
        day_today: "आज",
        day_tomorrow: "कल",
        day_wed: "बुध",
        day_thu: "गुरु",
        day_fri: "शुक्र",
        day_sat: "शनि",
        day_sun: "रवि",
        month_current: "नवंबर 2026",
        leg_sow: "बुवाई",
        leg_irrigate: "सिंचाई",
        leg_harvest: "कटाई",
        task_1_title: "फफूंदनाशक छिडकाव",
        task_1_desc: "बारिश से पहले सुरक्षा परत लागू करें।",
        task_2_title: "नमी जांचें",
        task_2_desc: "खेत 2 में जल निकासी सत्यापित करें।",
        task_3_title: "बाजार की तैयारी",
        task_3_desc: "कीमतें उछाल पर हैं। पहला बैच काटें।",
        urgent: "जरूरी",
        today: "आज",
        upcoming: "आगामी",

        kisan_helpline: "किसान हेल्पलाइन",
        expert_call: "विशेषज्ञ कॉल",
        pm_fasal: "पीएम फसल बीमा",
        report_disease: "रोग की रिपोर्ट करें",
        forum_feed: "किसान चौपाल",
        voice_post: "पोस्ट",
        recording: "रिकॉर्डिंग...",
        posted: "पोस्ट किया गया!",
        
        time_just_now: "अभी-अभी",
        time_2h_ago: "2 घंटे पहले",
        time_5h_ago: "5 घंटे पहले",
        time_1d_ago: "1 दिन पहले",
        voice_post_msg: "🎤 वॉयस संदेश (0:03)",
        post_1: "क्या कोई बता सकता है कि मेरे गेहूं पर यह सफेद पाउडर क्या है? कोई जैविक स्प्रे?",
        post_2: "आलू की थोक खरीद आज रात 8 बजे तक खुली है। मंडी में अच्छे रेट चल रहे हैं।",
        post_3: "कल उर्वरक सब्सिडी की जानकारी के लिए किसान हेल्पलाइन का उपयोग किया। बहुत मदद मिली।",

        alert_1: "<strong>कीट चेतावनी:</strong> इस सप्ताह आपके जिले में फॉल आर्मीवॉर्म का भारी जोखिम।",
        alert_2: "<strong>मौसम:</strong> 48 घंटों में भारी बेमौसम बारिश की आशंका। कटी हुई फसलों को ढकें।",

        advice_healthy: "आपकी फसल बहुत अच्छी दिख रही है! नियमित सिंचाई और मानक पोषण प्रबंधन बनाए रखें।",
        advice_blight: "झुलसा (Blight) का पता चला। प्रभावित हिस्सों को हटा दें। कॉपर आधारित फफूंदनाशक का प्रयोग करें।",
        advice_rust: "रतुआ (Rust) रोग। अगले मौसम में प्रतिरोधी किस्मों का उपयोग करें। तुरंत ट्रायज़ोल फफूंदनाशक लगाएं।",
        advice_pest: "कीटों का नुकसान। नीम के तेल (10,000 ppm) का स्प्रे करें या कृषि अधिकारी से सलाह लें।",
        advice_mildew: "पाउडरी मिल्ड्यू। सल्फर आधारित फफूंदनाशक का छिड़काव करें और हवा का प्रवाह बेहतर करें।",
        advice_smut: "स्मट रोग। संक्रमित बालियों को तुरंत नष्ट करें। अगले चक्र में बीज उपचार (Seed Treatment) का प्रयोग करें।",
        advice_rot: "जड़ गलन (Root Rot)। सिंचाई तुरंत रोक दें और धूप लगने दें। खेत में जल निकासी में सुधार करें।"
    }
};

let currentLang = 'en';

const i18n = {
    init: function() {
        const savedLang = localStorage.getItem('kisan-sathi-lang');
        if (savedLang && (savedLang === 'en' || savedLang === 'hi')) {
            currentLang = savedLang;
        }
        this.applyTranslations();
        this.updateToggleButton();
    },

    toggle: function() {
        currentLang = currentLang === 'en' ? 'hi' : 'en';
        localStorage.setItem('kisan-sathi-lang', currentLang);
        this.applyTranslations();
        this.updateToggleButton();
        
        // Dispatch event so other modules can react
        document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: currentLang } }));
    },

    getText: function(key) {
        return translations[currentLang][key] || translations['en'][key] || key;
    },

    applyTranslations: function() {
        // Find all elements with data-i18n attribute
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const text = this.getText(key);
            
            // Check if it's an option tag or input placeholder
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = text;
            } else {
                el.innerHTML = text; // innerHTML to support strong tags in alerts
            }
        });
    },

    updateToggleButton: function() {
        const toggleBtnText = document.querySelector('.lang-text');
        if (toggleBtnText) {
            toggleBtnText.textContent = currentLang === 'en' ? 'हिंदी' : 'A/अ';
        }
    },

    speak: function(textKey) {
        if (!window.speechSynthesis) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const text = this.getText(textKey) || textKey; // Fallback to raw text if key not found
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Try to set appropriate language voice
        utterance.lang = currentLang === 'hi' ? 'hi-IN' : 'en-IN';
        utterance.rate = 0.9; // Slightly slower for clarity
        
        window.speechSynthesis.speak(utterance);
    }
};
