# Fridge Chef 🥘

**Fridge Chef** is a premium, AI-powered recipe assistant that transforms the ingredients in your refrigerator into gourmet meals. Using cutting-edge AI recognition and a glassmorphism-inspired UI, it provides a seamless and sophisticated cooking experience.

![App Screenshot](https://raw.githubusercontent.com/username/fridge-chef/main/assets/banner.png)

## ✨ Key Features

- **📸 AI Ingredient Recognition**: Powered by Google Gemini 2.0 Flash. Simply snap a photo of your fridge, and the AI will instantly identify your ingredients.
- **📝 Smart Ingredient Management**: Easily edit, add, or remove detected ingredients through an intuitive, interactive UI.
- **🍳 Intelligent Recipe Matching**: Recommends the best recipes based on what you actually have, prioritizing high-match ingredients.
- **📖 Premium Cooking Mode**:
  - Visual guides for every step.
  - Hybrid gesture navigation (1/2-finger swipes for steps).
  - Native scrolling for a smooth reading experience.
- **📂 My Collection**: Save your favorite recipes and access them anytime in your persistent local storage (powered by AsyncStorage).
- **🌙 Glassmorphism UI**: A stunning, modern dark-mode interface with elegant gradients and smooth micro-animations.

## 🚀 Tech Stack

- **Framework**: Expo (React Native)
- **AI Engine**: Google Gemini 2.0 Flash API
- **State Management**: React Hooks
- **Persistence**: React Native AsyncStorage
- **Gestures**: React Native Gesture Handler (v2)
- **Vibration & Feedback**: Expo Haptics

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or later)
- Expo Go app on your physical device (or iOS/Android simulator)
- Google Gemini API Key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/fridge-chef.git
   cd fridge_cook
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory and add your API key:

   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Start the application**
   ```bash
   npx expo start
   ```

## 📖 Documentation

For more detailed information on development and architecture, please refer to the [docs](./docs) folder:

- [Architecture & Design Systems](./docs/architecture.md)
- [Gesture System Guide](./docs/gestures.md)
- [Feature Details](./docs/features.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

_Created with ❤️ by Fridge Chef Team_
