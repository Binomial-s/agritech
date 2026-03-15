// tfjs-model.js - Image Classification Logic (Mocked for 6 crops)

const mlModel = {
    isModelLoading: false,
    isModelLoaded: false,
    
    // 6 Specific Crop Data Mocks
    cropData: {
        wheat: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Powdery Mildew', advice: 'advice_mildew', severity: 'medium' },
            { id: 2, class: 'Leaf Rust', advice: 'advice_rust', severity: 'high' }
        ],
        tomato: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Early Blight', advice: 'advice_blight', severity: 'medium' },
            { id: 2, class: 'Late Blight', advice: 'advice_blight', severity: 'high' }
        ],
        potato: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Early Blight', advice: 'advice_blight', severity: 'medium' },
            { id: 2, class: 'Late Blight', advice: 'advice_blight', severity: 'high' }
        ],
        rice: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Brown Spot', advice: 'advice_rust', severity: 'medium' },
            { id: 2, class: 'Stem Borer (Pest)', advice: 'advice_pest', severity: 'high' }
        ],
        corn: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Common Smut', advice: 'advice_smut', severity: 'medium' },
            { id: 2, class: 'Fall Armyworm', advice: 'advice_pest', severity: 'high' }
        ],
        onion: [
            { id: 0, class: 'Healthy', advice: 'advice_healthy', severity: 'low' },
            { id: 1, class: 'Purple Blotch', advice: 'advice_blight', severity: 'medium' },
            { id: 2, class: 'Bulb Rot', advice: 'advice_rot', severity: 'high' }
        ]
    },

    init: async function() {
        if (this.isModelLoaded || this.isModelLoading) return;
        
        console.log("Initializing ML Model for 6 Crops...");
        this.isModelLoading = true;

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            console.log("Mock Model Loaded Successfully.");
            
            this.isModelLoaded = true;
            this.isModelLoading = false;
        } catch (error) {
            console.error("Error loading model:", error);
            this.isModelLoading = false;
        }
    },

    predict: async function(imageElement, cropType) {
        if (!this.isModelLoaded) {
            await this.init();
        }

        console.log(`Running inference for ${cropType}...`);

        // Simulated Prediction processing time
        await new Promise(resolve => setTimeout(resolve, 2000));

        const targetCropData = this.cropData[cropType] || this.cropData['wheat'];

        // Weighted randomizer (30% healthy, 40% medium, 30% high)
        const rand = Math.random();
        let resultIdx = 0; // Healthy
        
        if (rand > 0.70) resultIdx = 2; // High Severity
        else if (rand > 0.3) resultIdx = 1; // Medium Severity

        const mockConfidence = (0.75 + Math.random() * 0.23).toFixed(2); // 75% - 98%
        
        const prediction = targetCropData[resultIdx];

        return {
            className: prediction.class,
            probability: parseFloat(mockConfidence),
            id: prediction.id, // mapped specifically for crop
            adviceKey: prediction.advice,
            severity: prediction.severity
        };
    }
};
