import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Image, Alert, Dimensions } from 'react-native';
import { theme } from '../theme/theme';
import { Recipe } from '../constants/mockData';
import { getSavedRecipes, deleteRecipe } from '../utils/storage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface SavedRecipesScreenProps {
  onBack: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const SavedRecipesScreen: React.FC<SavedRecipesScreenProps> = ({ onBack, onSelectRecipe }) => {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadRecipes();
  }, []);

  const loadRecipes = async () => {
    setIsLoading(true);
    const recipes = await getSavedRecipes();
    setSavedRecipes(recipes);
    setIsLoading(false);
  };

  const handleDelete = (recipeId: string) => {
    Alert.alert(
      'Delete Recipe',
      'Are you sure you want to remove this recipe from your saved list?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await deleteRecipe(recipeId);
            loadRecipes();
          }
        }
      ]
    );
  };

  const renderItem = ({ item }: { item: Recipe }) => (
    <TouchableOpacity 
      style={[styles.recipeCard, theme.shadows.md]} 
      onPress={() => onSelectRecipe(item)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.recipeImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.recipeTitle} numberOfLines={1}>{item.title}</Text>
          <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.recipeSubtitle}>{item.prepTime} • {item.difficulty}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={{fontSize: 24, color: '#fff'}}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>My Collection</Text>
          <Text style={styles.subtitle}>{savedRecipes.length} Saved Recipes</Text>
        </View>
      </View>

      {savedRecipes.length > 0 ? (
        <FlatList
          data={savedRecipes}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📂</Text>
          <Text style={styles.emptyTitle}>Your collection is empty</Text>
          <Text style={styles.emptySubtitle}>Save recipes to find them here later!</Text>
          <TouchableOpacity style={styles.goBackButton} onPress={onBack}>
            <Text style={styles.goBackText}>Go Exploring</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  title: { fontSize: 28, fontWeight: '800', color: theme.colors.text },
  subtitle: { fontSize: 14, color: theme.colors.textSecondary },
  listContent: { padding: 20, paddingBottom: 100 },
  recipeCard: { backgroundColor: theme.colors.card, borderRadius: 20, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder },
  recipeImage: { width: '100%', height: 180 },
  cardContent: { padding: 15 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  recipeTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text, flex: 1, marginRight: 10 },
  deleteButton: { padding: 5 },
  deleteIcon: { fontSize: 18 },
  recipeSubtitle: { fontSize: 13, color: theme.colors.textSecondary },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 100 },
  emptyIcon: { fontSize: 60, marginBottom: 20 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: theme.colors.text, marginBottom: 8 },
  emptySubtitle: { fontSize: 15, color: theme.colors.textSecondary, textAlign: 'center', paddingHorizontal: 50, marginBottom: 30 },
  goBackButton: { backgroundColor: theme.colors.primary, paddingHorizontal: 25, paddingVertical: 12, borderRadius: 12 },
  goBackText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
