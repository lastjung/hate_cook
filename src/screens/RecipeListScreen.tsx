import React, { useMemo } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, Image, Dimensions } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { theme } from '../theme/theme';
import { mockRecipes, Recipe } from '../constants/mockData';
import { saveRecipe, getSavedRecipes } from '../utils/storage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface RecipeListScreenProps {
  ingredients: string[];
  onBack: () => void;
  onSelectRecipe: (recipe: Recipe) => void;
}

export const RecipeListScreen: React.FC<RecipeListScreenProps> = ({ ingredients, onBack, onSelectRecipe }) => {
  // 뒤로가기 제스처만 유지 (1/2개 손가락 수평)
  const backGesture = Gesture.Pan()
    .activeOffsetX([20, 100])
    .onEnd((event) => {
      if (event.numberOfPointers <= 2 && event.translationX > 80 && Math.abs(event.translationY) < 50) {
        onBack();
      }
    })
    .runOnJS(true);

  const [savedIds, setSavedIds] = React.useState<string[]>([]);

  React.useEffect(() => {
    loadSavedIds();
  }, []);

  const loadSavedIds = async () => {
    const saved = await getSavedRecipes();
    setSavedIds(saved.map(r => r.id));
  };

  const handleToggleSave = async (recipe: Recipe) => {
    if (savedIds.includes(recipe.id)) {
      // 이미 저장된 경우 경고만 하고 넘어가거나 삭제 로직 추가 가능 (여기서는 중복 저장 방지만 수행)
      return;
    }
    await saveRecipe(recipe);
    setSavedIds(prev => [...prev, recipe.id]);
  };

  const filteredRecipes = useMemo(() => {
    return mockRecipes
      .map(recipe => {
        const matchingItems = ingredients.filter(ing => 
          recipe.ingredients.some(recipeIng => 
            recipeIng.toLowerCase().includes(ing.toLowerCase()) ||
            ing.toLowerCase().includes(recipeIng.toLowerCase())
          )
        );
        return { ...recipe, matchCount: matchingItems.length, matchingIngredients: matchingItems };
      })
      .filter(recipe => recipe.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount);
  }, [ingredients]);

  const renderRecipeItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={[styles.recipeCard, theme.shadows.md]} 
      onPress={() => onSelectRecipe(item)}
      activeOpacity={0.8}
    >
      <Image source={{ uri: item.imageUrl || item.image }} style={styles.recipeImage} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.recipeTitle}>{item.title}</Text>
          <TouchableOpacity 
            onPress={() => handleToggleSave(item)}
            style={styles.saveBadgeButton}
          >
            <Text style={styles.saveIconText}>{savedIds.includes(item.id) ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.recipeDescription} numberOfLines={1}>{item.prepTime} • {item.difficulty}</Text>
          <View style={styles.matchBadge}>
            <Text style={styles.matchText}>{item.matchCount} Matches</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <GestureDetector gesture={backGesture}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={{fontSize: 24, color: '#fff'}}>←</Text>
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>Recommended</Text>
            <Text style={styles.subtitle}>{ingredients.length} Ingredients detected</Text>
          </View>
        </View>

        {filteredRecipes.length > 0 ? (
          <FlatList
            data={filteredRecipes}
            renderItem={renderRecipeItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true} // 네이티브 스크롤 복구
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={{fontSize: 50}}>🍳</Text>
            <Text style={styles.emptyTitle}>No Recipes Found</Text>
            <TouchableOpacity style={styles.retryButton} onPress={onBack}>
              <Text style={{color: '#fff', fontWeight: 'bold'}}>Go Back</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </GestureDetector>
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
  recipeTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text, flex: 1 },
  saveBadgeButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  saveIconText: { fontSize: 18 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  matchBadge: { backgroundColor: 'rgba(16, 185, 129, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  matchText: { color: theme.colors.primary, fontSize: 12, fontWeight: 'bold' },
  recipeDescription: { fontSize: 14, color: theme.colors.textSecondary, flex: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', color: theme.colors.text, marginVertical: 20 },
  retryButton: { backgroundColor: theme.colors.primary, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
});
