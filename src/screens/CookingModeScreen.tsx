import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Dimensions, Image, Alert } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { theme } from '../theme/theme';
import { Recipe } from '../constants/mockData';
import { saveRecipe, getSavedRecipes } from '../utils/storage';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CookingModeScreenProps {
  recipe: Recipe;
  onBack: () => void;
}

export const CookingModeScreen: React.FC<CookingModeScreenProps> = ({ recipe, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    checkIfSaved();
  }, [recipe.id]);

  const checkIfSaved = async () => {
    const savedList = await getSavedRecipes();
    setIsSaved(savedList.some(r => r.id === recipe.id));
  };

  const handleNext = () => {
    if (currentStep < recipe.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    } else {
      onBack();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  const handleSave = async () => {
    try {
      if (isSaved) {
        Alert.alert('Info', 'Recipe already saved.');
        return;
      }
      await saveRecipe(recipe);
      setIsSaved(true);
      Alert.alert('Success', 'Recipe saved successfully!');
    } catch (err: any) {
      Alert.alert('Error', `Failed to save recipe: ${err.message || 'Unknown error'}`);
    }
  };

  const horizontalGesture = Gesture.Pan()
    .activeOffsetX([-20, 20])
    .onEnd((event) => {
      if (event.numberOfPointers <= 2 && Math.abs(event.translationX) > 60 && Math.abs(event.translationY) < 50) {
        if (event.translationX < -60) {
          handleNext();
        } else if (event.translationX > 60) {
          handlePrev();
        }
      }
    })
    .runOnJS(true);

  return (
    <GestureDetector gesture={horizontalGesture}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerSubtitle}>Step {currentStep + 1} of {recipe.steps.length}</Text>
            <Text style={styles.headerTitle} numberOfLines={1}>{recipe.title}</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleSave} style={[styles.saveButtonContainer, isSaved && styles.savedButton]}>
              <Text style={styles.saveButtonText}>{isSaved ? 'SAVED ❤️' : 'SAVE 🤍'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onBack} style={styles.closeActionButton}>
              <Text style={{fontSize: 20, color: '#fff'}}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${((currentStep + 1) / recipe.steps.length) * 100}%` }]} />
        </View>

        <ScrollView 
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={true}
          scrollEnabled={true}
        >
          {recipe.imageUrl && (
            <Image source={{ uri: recipe.imageUrl }} style={styles.recipeImage} />
          )}
          
          <View style={styles.stepContainer}>
            <Text style={styles.stepText}>{recipe.steps[currentStep]}</Text>
          </View>
          
          <View style={{height: 100}} />
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[styles.navButton, currentStep === 0 && styles.disabled]} 
            onPress={handlePrev}
            disabled={currentStep === 0}
          >
            <Text style={styles.navText}>Prev</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navButton, styles.nextButton]} onPress={handleNext}>
            <Text style={styles.nextText}>{currentStep === recipe.steps.length - 1 ? 'Finish' : 'Next'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitleContainer: { flex: 1 },
  headerSubtitle: { color: theme.colors.primary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: theme.colors.text },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  saveButtonContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginLeft: 10 },
  saveButtonText: { color: theme.colors.text, fontSize: 13, fontWeight: 'bold' },
  closeActionButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  savedButton: { backgroundColor: 'rgba(255, 68, 68, 0.2)' },

  progressContainer: { height: 4, backgroundColor: theme.colors.surface, width: '100%' },
  progressBar: { height: '100%', backgroundColor: theme.colors.primary },
  scrollContent: { flexGrow: 1 },
  recipeImage: { width: '100%', height: 250, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  stepContainer: { padding: 30 },
  stepText: { color: theme.colors.text, fontSize: 32, fontWeight: '800', lineHeight: 44 },
  footer: { flexDirection: 'row', padding: 25, paddingBottom: 40, backgroundColor: theme.colors.card },
  navButton: { flex: 1, paddingVertical: 18, borderRadius: 15, alignItems: 'center', backgroundColor: theme.colors.surface, marginRight: 15 },
  nextButton: { backgroundColor: theme.colors.primary, marginRight: 0 },
  navText: { color: theme.colors.text, fontSize: 18, fontWeight: '700' },
  nextText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  disabled: { opacity: 0.3 }
});
