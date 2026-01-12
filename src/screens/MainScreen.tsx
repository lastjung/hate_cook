import 'react-native-get-random-values';
import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image, Dimensions, Platform, TextInput, KeyboardAvoidingView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_API_KEY } from '@env';
import { theme } from '../theme/theme';

interface MainScreenProps {
  onNavigateToRecipes: (ingredients: string[]) => void;
  onNavigateToSaved: () => void;
}

const getIngredientEmoji = (name: string): string => {
  const n = name.toLowerCase();
  if (n.includes('kimchi')) return '🥬';
  if (n.includes('egg')) return '🥚';
  if (n.includes('beef') || n.includes('steak')) return '🥩';
  if (n.includes('chicken')) return '🍗';
  if (n.includes('pork')) return '🥓';
  if (n.includes('milk')) return '🥛';
  if (n.includes('cheese')) return '🧀';
  if (n.includes('onion')) return '🧅';
  if (n.includes('garlic')) return '🧄';
  if (n.includes('apple')) return '🍎';
  if (n.includes('orange')) return '🍊';
  if (n.includes('strawberry')) return '🍓';
  if (n.includes('avocado')) return '🥑';
  if (n.includes('bread')) return '🍞';
  if (n.includes('noodle') || n.includes('pasta')) return '🍝';
  if (n.includes('rice')) return '🍚';
  if (n.includes('fish')) return '🐟';
  if (n.includes('carrot')) return '🥕';
  if (n.includes('potato')) return '🥔';
  if (n.includes('tomato')) return '🍅';
  return '🥘';
};

export const MainScreen: React.FC<MainScreenProps> = ({ onNavigateToRecipes, onNavigateToSaved }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showIngredients, setShowIngredients] = useState(false);
  const [recognizedIngredients, setRecognizedIngredients] = useState<string[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [newIngredient, setNewIngredient] = useState('');
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    if (isCameraActive && !permission?.granted) {
      requestPermission();
    }
  }, [isCameraActive]);

  const processImageWithGemini = async (base64Data: string) => {
    if (!base64Data) return;
    setIsProcessing(true);
    setShowIngredients(false);
    setIsEditMode(false);

    try {
      if (!GEMINI_API_KEY) throw new Error("API KEY MISSING");
      const freshGenAI = new GoogleGenerativeAI(GEMINI_API_KEY.trim());
      const model = freshGenAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const prompt = "List the food ingredients in the image, separated by commas. English only.";
      const imagePart = { inlineData: { data: base64Data, mimeType: "image/jpeg" } };
      const result = await model.generateContent([prompt, imagePart]);
      const response = await result.response;
      const text = response.text();
      if (text) {
        setRecognizedIngredients(text.split(',').map(s => s.trim()).filter(s => s.length > 0));
      }
      setShowIngredients(true);
    } catch (e) {
      setRecognizedIngredients(['Recognition Error']);
      setShowIngredients(true);
    } finally {
      setIsProcessing(false);
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission to access camera roll is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setCapturedImage(asset.uri);
      let base64 = asset.base64;
      if (!base64 && asset.uri) {
        base64 = await FileSystem.readAsStringAsync(asset.uri, { encoding: 'base64' });
      }
      if (base64) processImageWithGemini(base64);
    }
  };

  const handleDemoMode = () => {
    setCapturedImage(null);
    setRecognizedIngredients(['Tomato', 'Onion', 'Chicken Breast', 'Pasta']);
    setShowIngredients(true);
    setIsEditMode(false);
  };

  if (isCameraActive) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView style={styles.camera} ref={cameraRef}>
          <TouchableOpacity style={styles.closeButton} onPress={() => setIsCameraActive(false)}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shutter} onPress={async () => {
            if (cameraRef.current) {
              const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.5 });
              setCapturedImage(photo.uri);
              setIsCameraActive(false);
              processImageWithGemini(photo.base64);
            }
          }}>
            <View style={styles.shutterInner} />
          </TouchableOpacity>
        </CameraView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.content} 
        showsVerticalScrollIndicator={true}
        scrollEnabled={true}
      >
        <View style={styles.headerSection}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>Fridge Chef</Text>
            <TouchableOpacity onPress={onNavigateToSaved} style={styles.folderButton}>
              <Text style={styles.folderText}>My Recipes</Text>
              <Text style={styles.folderIcon}>📂</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.subtitle}>Premium AI Cooking Assistant</Text>
        </View>

        <View style={[styles.mainCard, theme.shadows.lg]}>
          <View style={styles.uploadSection}>
            {!capturedImage ? (
              <View style={styles.scanButtonContainer}>
                <TouchableOpacity style={styles.scanButton} onPress={() => setIsCameraActive(true)}>
                  <View style={styles.scanIconContainer}><Text style={styles.scanIcon}>📸</Text></View>
                  <Text style={styles.scanButtonText}>Scan My Fridge</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.galleryButton} onPress={pickImage}>
                  <Text style={styles.galleryButtonText}>Choose from Gallery</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.previewContainer}>
                <Image source={{ uri: capturedImage }} style={styles.previewImage} />
                <TouchableOpacity style={styles.retakeFloatingButton} onPress={() => setCapturedImage(null)}>
                  <Text style={styles.retakeFloatingText}>🔄 Retake</Text>
                </TouchableOpacity>
              </View>
            )}
            {isProcessing && (
              <View style={styles.processingOverlay}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
                <Text style={styles.processingText}>AI analyzing...</Text>
              </View>
            )}
          </View>
          {!capturedImage && !isProcessing && (
            <TouchableOpacity style={styles.demoButton} onPress={handleDemoMode}>
              <Text style={styles.demoButtonText}>✨ Try Demo Mode (Quick Scan)</Text>
            </TouchableOpacity>
          )}
        </View>

        {showIngredients && (
          <View style={styles.resultContainer}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Detected</Text>
              <TouchableOpacity onPress={() => setIsEditMode(!isEditMode)} style={styles.editToggleButton}>
                <Text style={styles.editToggleText}>{isEditMode ? 'Done' : 'Edit'}</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.ingredientGrid}>
              {recognizedIngredients.map((name, index) => (
                <View key={index} style={styles.badge}>
                  <Text style={styles.badgeText}>{getIngredientEmoji(name)} {name}</Text>
                  {isEditMode && (
                    <TouchableOpacity onPress={() => {
                      const updated = [...recognizedIngredients];
                      updated.splice(index, 1);
                      setRecognizedIngredients(updated);
                    }} style={styles.minRemove}>
                      <Text style={{color: '#ff4444', fontWeight: 'bold'}}>✕</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>

            {isEditMode && (
              <View style={styles.addItemContainer}>
                <TextInput
                  style={styles.addInput}
                  placeholder="Add more..."
                  placeholderTextColor="#777"
                  value={newIngredient}
                  onChangeText={setNewIngredient}
                  onSubmitEditing={() => {
                    if (newIngredient.trim()) {
                      setRecognizedIngredients([...recognizedIngredients, newIngredient.trim()]);
                      setNewIngredient('');
                    }
                  }}
                />
                <TouchableOpacity onPress={() => {
                  if (newIngredient.trim()) {
                    setRecognizedIngredients([...recognizedIngredients, newIngredient.trim()]);
                    setNewIngredient('');
                  }
                }} style={styles.addButton}><Text style={styles.addButtonText}>+</Text></TouchableOpacity>
              </View>
            )}

            <TouchableOpacity 
              style={[styles.suggestButton, theme.shadows.md]}
              onPress={() => onNavigateToRecipes(recognizedIngredients)}
            >
              <Text style={styles.suggestButtonText}>Find Recipes</Text>
            </TouchableOpacity>
            <View style={{height: 100}} />
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 20, paddingTop: 70 },
  headerSection: { marginBottom: 30 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 38, fontWeight: '900', color: theme.colors.text, letterSpacing: -1 },
  folderButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.surface, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 },
  folderText: { color: theme.colors.text, fontSize: 13, fontWeight: '700', marginRight: 6 },
  folderIcon: { fontSize: 16 },
  subtitle: { fontSize: 16, color: theme.colors.textSecondary, marginTop: 4 },
  mainCard: { backgroundColor: theme.colors.card, borderRadius: 24, overflow: 'hidden', borderWidth: 1, borderColor: theme.colors.glassBorder },
  uploadSection: { height: 350, justifyContent: 'center', alignItems: 'center' },
  scanButtonContainer: { width: '100%', alignItems: 'center' },
  scanButton: { alignItems: 'center', width: '100%', padding: 20 },
  scanIconContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: theme.colors.surface, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  scanIcon: { fontSize: 32 },
  scanButtonText: { color: theme.colors.text, fontSize: 20, fontWeight: '700' },
  galleryButton: { marginTop: 15, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)' },
  galleryButtonText: { color: theme.colors.textSecondary, fontSize: 15, fontWeight: '600' },
  demoButton: { padding: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', alignItems: 'center' },
  demoButtonText: { color: theme.colors.primary, fontWeight: '600', fontSize: 15 },
  cameraContainer: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 50 },
  closeButton: { position: 'absolute', top: 50, right: 30, width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  closeButtonText: { color: '#fff', fontSize: 20 },
  shutter: { width: 70, height: 70, borderRadius: 35, borderWidth: 5, borderColor: '#fff', padding: 5 },
  shutterInner: { flex: 1, borderRadius: 30, backgroundColor: '#fff' },
  previewContainer: { width: '100%', height: '100%' },
  previewImage: { width: '100%', height: '100%' },
  retakeFloatingButton: { position: 'absolute', bottom: 20, right: 20, backgroundColor: 'rgba(0,0,0,0.6)', padding: 12, borderRadius: 20 },
  retakeFloatingText: { color: '#fff' },
  processingOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  processingText: { color: '#fff', marginTop: 15, fontWeight: 'bold' },
  resultContainer: { marginTop: 30 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 22, fontWeight: '800', color: theme.colors.text },
  editToggleButton: { padding: 8 },
  editToggleText: { color: theme.colors.primary, fontWeight: 'bold' },
  ingredientGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  badge: { backgroundColor: theme.colors.surface, paddingHorizontal: 15, paddingVertical: 10, borderRadius: 12, marginRight: 8, marginBottom: 8, flexDirection: 'row', alignItems: 'center' },
  badgeText: { color: theme.colors.text, fontWeight: '600' },
  minRemove: { marginLeft: 10, padding: 2 },
  addItemContainer: { flexDirection: 'row', marginBottom: 20 },
  addInput: { flex: 1, backgroundColor: theme.colors.surface, color: '#fff', borderRadius: 10, padding: 12, marginRight: 10 },
  addButton: { width: 44, height: 44, backgroundColor: theme.colors.primary, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 24 },
  suggestButton: { backgroundColor: theme.colors.primary, padding: 20, borderRadius: 18, alignItems: 'center', marginTop: 10 },
  suggestButtonText: { color: '#fff', fontSize: 18, fontWeight: '800' },
});
