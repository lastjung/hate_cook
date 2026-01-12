# Gesture System Guide

Fridge Chef implements a specialized gesture system to improve accessibility for users with messy or wet hands in the kitchen.

## 🖐️ Gesture Logic

Initially, we implemented a complex native gesture system, but encountered runtime issues with simulator mice/trackpads. We transitioned to a **Standard Scroll + Hybrid Gesture** approach for maximum stability.

### 1. Horizontal Navigation (PanGesture)

- **Scope**: `CookingModeScreen` & `RecipeListScreen`
- **Trigger**: 1 or 2 fingers horizontal swipe.
- **Action**:
  - `CookingMode`: Moves to Next/Prev step.
  - `RecipeList`: Triggers "Back" to Main screen.
- **Config**:
  ```typescript
  .activeOffsetX([-20, 20]) // Sensitivity
  .runOnJS(true)           // Stable JS thread execution
  ```

### 2. Vertical Scrolling

- **Mechanism**: Native `ScrollView` & `FlatList`.
- **Stability**: Reverted `scrollEnabled={true}` to ensure standard mouse wheel and trackpad support in simulators.
- **Accessibility**: Users can use standard scrolling for fine-grained control of recipe content.

## 🛠️ Implementation Details

The gestures are managed via `react-native-gesture-handler` (v2) and the `GestureDetector` API. By utilizing `.runOnJS(true)`, we bypass complex Reanimated Worklet issues while maintaining a responsive 60fps feel for navigation triggers.
