import AsyncStorage from '@react-native-async-storage/async-storage';
import { Recipe } from '../constants/mockData';

const STORAGE_KEY = '@fridge_chef_saved_recipes';

export const getSavedRecipes = async (): Promise<Recipe[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to load recipes from AsyncStorage:', e);
    return [];
  }
};

export const saveRecipe = async (recipe: Recipe): Promise<void> => {
  try {
    const current = await getSavedRecipes();
    // 중복 체크
    if (current.some(r => r.id === recipe.id)) return;
    
    const updated = [...current, recipe];
    const jsonValue = JSON.stringify(updated);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e: any) {
    console.error('Save failed:', e);
    throw new Error(`Storage failed: ${e.message}`);
  }
};

export const deleteRecipe = async (recipeId: string): Promise<void> => {
  try {
    const current = await getSavedRecipes();
    const updated = current.filter(r => r.id !== recipeId);
    const jsonValue = JSON.stringify(updated);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e: any) {
    console.error('Delete failed:', e);
    throw new Error(`Delete failed: ${e.message}`);
  }
};
