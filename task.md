# Kisan Sathi Enhancements Tasks

- [ ] Project Setup & Planning
  - [x] Analyze requirements
  - [x] Create implementation plan
  - [ ] Await user approval on new features

## Advanced Web App Features

- [x] **Enhance AI Scanner**
  - [x] Integrate mapping for 6 total crops (Tomato, Wheat, Rice, Potato, Corn, Onion)
  - [x] Add Animated Confidence Bar visual
  - [x] Add severity badge (Low/Medium/High)
  - [x] Create Hindi translated advice mapping for all 6 crops
- [x] **Enhance Market Prices**
  - [x] Display prices for 5 local Mandis (e.g. Meerut, Modinagar, Hapur, Muzaffarnagar, Sardhana)
  - [x] Show Mandi distance from the user implicitly
  - [x] Add Profit Calculator UI:
    - [x] Yield Input (Qtl)
    - [x] Transport Cost Input (Rs)
    - [x] Update Net Returns automatically across the 5 Mandis
- [x] **Add Crop Calendar**
  - [x] Setup 3 horizontal sub-tabs: Weather, Calendar, Tasks
  - [x] "Weather" Tab: 7-day forecast with rain probabilities and warning alerts against spraying before rain.
  - [x] "Calendar" Tab: Color-coded dot days indicating optimal 'Sow', 'Irrigate', 'Harvest' times.
  - [x] "Tasks" Tab: Vertical list of active tasks with urgency badges.
- [x] **Add Community SOS & Forum**
  - [x] Render prominent Quick Action buttons: Kisan Helpline Call, Expert Video Call, Insurance Info.
  - [x] Setup mock "Farmer Forum" feed with Hindi translated community posts.
  - [x] Implement a Voice simulation button to add mock voice posts.
- [x] **Translation Toggle Refinement**
  - [x] Change existing `I18n` dictionary to include new specific agricultural terms.
  - [x] Setup explicit prominent "हिंदी" Header toggle.
  
- [ ] Verification
  - [ ] Test in browser subagent
  - [ ] Verify animations and layout on mobile dimensions
