# Project Architecture

This document outlines the structural and design decisions made for **Fridge Chef**.

## 🏗️ Project Structure

```text
hate_cook/
├── App.tsx             # Main entry point & Navigation Controller
├── src/
│   ├── screens/        # UI Screens (Main, RecipeList, Cooking, Saved)
│   ├── theme/          # Design System (Colors, Shadows, Glassmorphism)
│   ├── utils/          # Persistent Storage & Utility functions
│   └── constants/      # Mock Data & Type definitions
├── docs/               # Detailed documentation
└── assets/             # Static images & icons
```

## 🎨 Design System (Glassmorphism)

Fridge Chef utilizes a custom **Glassmorphism** theme defined in `src/theme/theme.ts`.

- **Blur & Transparency**: Using semi-transparent surface colors for a modern look.
- **Vibrant Accents**: Primary emerald green (`#10b981`) combined with deep charcoal backgrounds.
- **Typography**: Heavy, bold headers for readability in a kitchen environment.

## 💾 Data Persistence

We transitioned from `expo-file-system` to **AsyncStorage** for maximum reliability across all environments.

- **Key**: `@fridge_chef_saved_recipes`
- **Method**: Atomic JSON serialization for recipe collections.

## 🤖 AI Integration

- **Model**: `gemini-2.0-flash`
- **Purpose**: Multi-modal ingredient recognition.
- **Prompt Engineering**: Optimized for comma-separated output for direct parsing into React state.
