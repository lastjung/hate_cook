import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { theme } from './src/theme/theme';
import { MainScreen } from './src/screens/MainScreen';
import { RecipeListScreen } from './src/screens/RecipeListScreen';
import { SavedRecipesScreen } from './src/screens/SavedRecipesScreen';
import { CookingModeScreen } from './src/screens/CookingModeScreen';
import { Recipe } from './src/constants/mockData';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'main' | 'recipes' | 'cooking' | 'saved'>('main');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [detectedIngredients, setDetectedIngredients] = useState<string[]>([]);

  const handleNavigateToRecipes = (ingredients?: string[]) => {
    if (ingredients) {
      setDetectedIngredients(ingredients);
    }
    setCurrentScreen('recipes');
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setCurrentScreen('cooking');
  };

  const handleNavigateToSaved = () => {
    setCurrentScreen('saved');
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        {currentScreen === 'main' && (
          <MainScreen 
            onNavigateToRecipes={handleNavigateToRecipes} 
            onNavigateToSaved={handleNavigateToSaved}
          />
        )}
        {currentScreen === 'recipes' && (
          <RecipeListScreen 
            ingredients={detectedIngredients}
            onSelectRecipe={handleSelectRecipe} 
            onBack={() => setCurrentScreen('main')} 
          />
        )}
        {currentScreen === 'cooking' && selectedRecipe && (
          <CookingModeScreen 
            recipe={selectedRecipe} 
            onBack={() => setCurrentScreen('recipes')} 
          />
        )}
        {currentScreen === 'saved' && (
          <SavedRecipesScreen 
            onBack={() => setCurrentScreen('main')}
            onSelectRecipe={handleSelectRecipe}
          />
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
});
