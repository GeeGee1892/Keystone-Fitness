import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, SafeAreaView,
  StyleSheet, Modal, TextInput, Alert, ActivityIndicator, Animated
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';

// Macro colors
const COLORS = {
  protein: '#10b981',
  carbs: '#3b82f6',
  fat: '#f59e0b',
  calories: '#fff',
  caloriesOver: '#ef4444',
  success: '#10b981',
  background: '#000',
  card: '#18181b',
  border: '#27272a',
  textMuted: '#71717a',
  textDim: '#52525b',
};

// Extensive UK food database
const PRESET_FOODS = [
  // === PROTEINS ===
  { id: 'eggs_2', name: 'Eggs (2 large)', calories: 156, protein: 13, carbs: 1, fat: 11, serving: '2 eggs' },
  { id: 'eggs_3', name: 'Eggs (3 large)', calories: 234, protein: 20, carbs: 2, fat: 16, serving: '3 eggs' },
  { id: 'egg_whites_3', name: 'Egg Whites (3)', calories: 51, protein: 11, carbs: 0, fat: 0, serving: '3 whites' },
  { id: 'chicken_breast', name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fat: 4, serving: '100g' },
  { id: 'chicken_thigh', name: 'Chicken Thigh', calories: 209, protein: 26, carbs: 0, fat: 11, serving: '100g' },
  { id: 'turkey_mince', name: 'Turkey Mince (lean)', calories: 150, protein: 30, carbs: 0, fat: 3, serving: '100g' },
  { id: 'beef_mince_5', name: 'Beef Mince 5% fat', calories: 137, protein: 21, carbs: 0, fat: 6, serving: '100g' },
  { id: 'beef_mince_20', name: 'Beef Mince 20% fat', calories: 250, protein: 18, carbs: 0, fat: 20, serving: '100g' },
  { id: 'beef_steak', name: 'Sirloin Steak', calories: 206, protein: 27, carbs: 0, fat: 10, serving: '100g' },
  { id: 'pork_loin', name: 'Pork Loin', calories: 143, protein: 27, carbs: 0, fat: 4, serving: '100g' },
  { id: 'bacon_2', name: 'Bacon (2 rashers)', calories: 120, protein: 10, carbs: 0, fat: 9, serving: '2 rashers' },
  { id: 'salmon', name: 'Salmon Fillet', calories: 208, protein: 20, carbs: 0, fat: 13, serving: '100g' },
  { id: 'cod', name: 'Cod Fillet', calories: 82, protein: 18, carbs: 0, fat: 1, serving: '100g' },
  { id: 'tuna_canned', name: 'Tuna (canned in water)', calories: 116, protein: 26, carbs: 0, fat: 1, serving: '100g' },
  { id: 'prawns', name: 'King Prawns', calories: 70, protein: 15, carbs: 0, fat: 1, serving: '100g' },
  
  // === UK BRANDED PROTEINS ===
  { id: 'tesco_chicken', name: 'Tesco Chicken Breast', calories: 106, protein: 24, carbs: 0, fat: 1, serving: '100g' },
  { id: 'aldi_chicken', name: 'Aldi Chicken Breast', calories: 110, protein: 24, carbs: 0, fat: 1, serving: '100g' },
  { id: 'princes_tuna', name: 'Princes Tuna Chunks', calories: 108, protein: 24, carbs: 0, fat: 1, serving: '1 can (145g)' },
  { id: 'john_west_tuna', name: 'John West Tuna Steak', calories: 110, protein: 25, carbs: 0, fat: 1, serving: '100g' },
  
  // === DAIRY ===
  { id: 'greek_yogurt_0', name: 'Greek Yogurt 0% Fat', calories: 59, protein: 10, carbs: 4, fat: 0, serving: '100g' },
  { id: 'greek_yogurt_full', name: 'Greek Yogurt Full Fat', calories: 97, protein: 9, carbs: 4, fat: 5, serving: '100g' },
  { id: 'skyr', name: 'Skyr', calories: 63, protein: 11, carbs: 4, fat: 0, serving: '100g' },
  { id: 'cottage_cheese', name: 'Cottage Cheese', calories: 98, protein: 11, carbs: 3, fat: 4, serving: '100g' },
  { id: 'cheddar', name: 'Cheddar Cheese', calories: 416, protein: 25, carbs: 1, fat: 35, serving: '100g' },
  { id: 'cheddar_30g', name: 'Cheddar (30g slice)', calories: 125, protein: 8, carbs: 0, fat: 10, serving: '30g' },
  { id: 'milk_whole', name: 'Whole Milk', calories: 63, protein: 3, carbs: 5, fat: 4, serving: '100ml' },
  { id: 'milk_semi', name: 'Semi-Skimmed Milk', calories: 46, protein: 3, carbs: 5, fat: 2, serving: '100ml' },
  { id: 'milk_skimmed', name: 'Skimmed Milk', calories: 34, protein: 3, carbs: 5, fat: 0, serving: '100ml' },
  
  // === UK BRANDED DAIRY ===
  { id: 'fage_0', name: 'Fage Total 0%', calories: 57, protein: 10, carbs: 4, fat: 0, serving: '100g' },
  { id: 'fage_2', name: 'Fage Total 2%', calories: 73, protein: 9, carbs: 4, fat: 2, serving: '100g' },
  { id: 'arla_skyr', name: 'Arla Skyr', calories: 63, protein: 11, carbs: 4, fat: 0, serving: '100g' },
  { id: 'arla_protein', name: 'Arla Protein Yogurt', calories: 78, protein: 15, carbs: 5, fat: 0, serving: '200g pot' },
  { id: 'muller_light', name: 'Muller Light', calories: 78, protein: 6, carbs: 12, fat: 0, serving: '175g pot' },
  { id: 'cathedral_city', name: 'Cathedral City Cheddar', calories: 416, protein: 25, carbs: 0, fat: 35, serving: '100g' },
  { id: 'alpro_soya', name: 'Alpro Soya Milk', calories: 33, protein: 3, carbs: 0, fat: 2, serving: '100ml' },
  { id: 'oatly', name: 'Oatly Oat Milk', calories: 44, protein: 1, carbs: 7, fat: 2, serving: '100ml' },
  
  // === CARBS ===
  { id: 'rice_white', name: 'White Rice (cooked)', calories: 130, protein: 3, carbs: 28, fat: 0, serving: '100g' },
  { id: 'rice_brown', name: 'Brown Rice (cooked)', calories: 112, protein: 3, carbs: 23, fat: 1, serving: '100g' },
  { id: 'rice_150g', name: 'Rice Portion (150g)', calories: 195, protein: 5, carbs: 42, fat: 0, serving: '150g' },
  { id: 'pasta_cooked', name: 'Pasta (cooked)', calories: 131, protein: 5, carbs: 25, fat: 1, serving: '100g' },
  { id: 'pasta_200g', name: 'Pasta Portion (200g)', calories: 262, protein: 10, carbs: 50, fat: 2, serving: '200g' },
  { id: 'potato_boiled', name: 'Boiled Potatoes', calories: 77, protein: 2, carbs: 17, fat: 0, serving: '100g' },
  { id: 'potato_baked', name: 'Baked Potato (medium)', calories: 161, protein: 4, carbs: 37, fat: 0, serving: '200g' },
  { id: 'sweet_potato', name: 'Sweet Potato', calories: 86, protein: 2, carbs: 20, fat: 0, serving: '100g' },
  { id: 'chips_oven', name: 'Oven Chips', calories: 165, protein: 3, carbs: 28, fat: 5, serving: '100g' },
  { id: 'bread_white', name: 'White Bread (slice)', calories: 79, protein: 3, carbs: 15, fat: 1, serving: '1 slice' },
  { id: 'bread_wholemeal', name: 'Wholemeal Bread (slice)', calories: 82, protein: 4, carbs: 14, fat: 1, serving: '1 slice' },
  { id: 'oats_dry', name: 'Oats (dry)', calories: 375, protein: 11, carbs: 66, fat: 7, serving: '100g' },
  { id: 'oats_40g', name: 'Oats (40g portion)', calories: 150, protein: 4, carbs: 26, fat: 3, serving: '40g' },
  { id: 'wrap_tortilla', name: 'Tortilla Wrap', calories: 159, protein: 4, carbs: 27, fat: 4, serving: '1 wrap' },
  { id: 'bagel', name: 'Bagel', calories: 245, protein: 9, carbs: 48, fat: 1, serving: '1 bagel' },
  { id: 'crumpet', name: 'Crumpet', calories: 90, protein: 3, carbs: 18, fat: 0, serving: '1 crumpet' },
  { id: 'pitta', name: 'Pitta Bread', calories: 165, protein: 6, carbs: 33, fat: 1, serving: '1 pitta' },
  
  // === UK BRANDED CARBS ===
  { id: 'weetabix_2', name: 'Weetabix (2 biscuits)', calories: 136, protein: 5, carbs: 26, fat: 1, serving: '2 biscuits' },
  { id: 'weetabix_protein', name: 'Weetabix Protein', calories: 172, protein: 11, carbs: 26, fat: 2, serving: '2 biscuits' },
  { id: 'quaker_oats', name: 'Quaker Oats', calories: 375, protein: 11, carbs: 60, fat: 8, serving: '100g' },
  { id: 'quaker_sachet', name: 'Quaker Oats Sachet', calories: 135, protein: 4, carbs: 24, fat: 2, serving: '1 sachet' },
  { id: 'hovis_wholemeal', name: 'Hovis Wholemeal (slice)', calories: 78, protein: 4, carbs: 13, fat: 1, serving: '1 slice' },
  { id: 'warburtons', name: 'Warburtons Toastie (slice)', calories: 95, protein: 4, carbs: 17, fat: 1, serving: '1 slice' },
  { id: 'kingsmill', name: 'Kingsmill 50/50 (slice)', calories: 82, protein: 4, carbs: 14, fat: 1, serving: '1 slice' },
  { id: 'uncle_bens', name: "Uncle Ben's Rice Pouch", calories: 282, protein: 6, carbs: 58, fat: 2, serving: '250g pouch' },
  { id: 'tilda_rice', name: 'Tilda Basmati (dry)', calories: 353, protein: 9, carbs: 78, fat: 1, serving: '100g' },
  
  // === FRUITS ===
  { id: 'banana', name: 'Banana', calories: 105, protein: 1, carbs: 27, fat: 0, serving: '1 medium' },
  { id: 'apple', name: 'Apple', calories: 95, protein: 0, carbs: 25, fat: 0, serving: '1 medium' },
  { id: 'orange', name: 'Orange', calories: 62, protein: 1, carbs: 15, fat: 0, serving: '1 medium' },
  { id: 'grapes', name: 'Grapes', calories: 67, protein: 1, carbs: 17, fat: 0, serving: '100g' },
  { id: 'strawberries', name: 'Strawberries', calories: 32, protein: 1, carbs: 8, fat: 0, serving: '100g' },
  { id: 'blueberries', name: 'Blueberries', calories: 57, protein: 1, carbs: 14, fat: 0, serving: '100g' },
  
  // === VEGETABLES ===
  { id: 'broccoli', name: 'Broccoli', calories: 34, protein: 3, carbs: 7, fat: 0, serving: '100g' },
  { id: 'spinach', name: 'Spinach', calories: 23, protein: 3, carbs: 4, fat: 0, serving: '100g' },
  { id: 'peas', name: 'Garden Peas', calories: 84, protein: 6, carbs: 14, fat: 0, serving: '100g' },
  { id: 'sweetcorn', name: 'Sweetcorn', calories: 86, protein: 3, carbs: 19, fat: 1, serving: '100g' },
  { id: 'carrots', name: 'Carrots', calories: 41, protein: 1, carbs: 10, fat: 0, serving: '100g' },
  { id: 'mixed_veg', name: 'Mixed Vegetables', calories: 50, protein: 2, carbs: 10, fat: 0, serving: '100g' },
  
  // === FATS & NUTS ===
  { id: 'olive_oil', name: 'Olive Oil', calories: 119, protein: 0, carbs: 0, fat: 14, serving: '1 tbsp' },
  { id: 'butter', name: 'Butter', calories: 74, protein: 0, carbs: 0, fat: 8, serving: '10g' },
  { id: 'avocado_half', name: 'Avocado (half)', calories: 160, protein: 2, carbs: 9, fat: 15, serving: '1/2' },
  { id: 'almonds', name: 'Almonds', calories: 164, protein: 6, carbs: 6, fat: 14, serving: '28g' },
  { id: 'peanuts', name: 'Peanuts', calories: 161, protein: 7, carbs: 5, fat: 14, serving: '28g' },
  { id: 'cashews', name: 'Cashews', calories: 157, protein: 5, carbs: 9, fat: 12, serving: '28g' },
  { id: 'peanut_butter', name: 'Peanut Butter', calories: 94, protein: 4, carbs: 3, fat: 8, serving: '1 tbsp' },
  { id: 'almond_butter', name: 'Almond Butter', calories: 98, protein: 3, carbs: 3, fat: 9, serving: '1 tbsp' },
  
  // === UK BRANDED FATS ===
  { id: 'lurpak', name: 'Lurpak Butter', calories: 108, protein: 0, carbs: 0, fat: 12, serving: '15g' },
  { id: 'flora', name: 'Flora Light', calories: 54, protein: 0, carbs: 0, fat: 6, serving: '15g' },
  { id: 'whole_earth_pb', name: 'Whole Earth Peanut Butter', calories: 93, protein: 4, carbs: 3, fat: 8, serving: '1 tbsp' },
  { id: 'meridian_pb', name: 'Meridian Peanut Butter', calories: 94, protein: 4, carbs: 3, fat: 8, serving: '1 tbsp' },
  
  // === PROTEIN SUPPLEMENTS ===
  { id: 'whey_scoop', name: 'Whey Protein (1 scoop)', calories: 120, protein: 24, carbs: 3, fat: 2, serving: '30g' },
  { id: 'whey_2_scoops', name: 'Whey Protein (2 scoops)', calories: 240, protein: 48, carbs: 6, fat: 4, serving: '60g' },
  { id: 'protein_shake_milk', name: 'Protein Shake + Milk', calories: 270, protein: 32, carbs: 15, fat: 6, serving: '1 shake' },
  
  // === UK BRANDED SUPPLEMENTS ===
  { id: 'myprotein_whey', name: 'MyProtein Impact Whey', calories: 103, protein: 21, carbs: 1, fat: 2, serving: '25g' },
  { id: 'optimum_gold', name: 'Optimum Gold Standard', calories: 120, protein: 24, carbs: 3, fat: 1, serving: '30g' },
  { id: 'grenade_bar', name: 'Grenade Carb Killa Bar', calories: 214, protein: 23, carbs: 17, fat: 8, serving: '60g bar' },
  { id: 'fulfil_bar', name: 'Fulfil Protein Bar', calories: 195, protein: 20, carbs: 18, fat: 7, serving: '55g bar' },
  { id: 'barebells_bar', name: 'Barebells Protein Bar', calories: 198, protein: 20, carbs: 18, fat: 7, serving: '55g bar' },
  { id: 'huel_black', name: 'Huel Black (2 scoops)', calories: 400, protein: 40, carbs: 24, fat: 18, serving: '90g' },
  { id: 'huel_bar', name: 'Huel Bar', calories: 200, protein: 15, carbs: 20, fat: 8, serving: '1 bar' },
  
  // === CONVENIENCE & READY MEALS ===
  { id: 'baked_beans', name: 'Baked Beans (half tin)', calories: 164, protein: 10, carbs: 24, fat: 1, serving: '200g' },
  { id: 'beans_toast', name: 'Beans on Toast', calories: 320, protein: 14, carbs: 52, fat: 4, serving: '1 serving' },
  { id: 'heinz_beans', name: 'Heinz Baked Beans', calories: 164, protein: 10, carbs: 24, fat: 1, serving: '200g' },
  { id: 'heinz_soup', name: 'Heinz Tomato Soup', calories: 124, protein: 2, carbs: 22, fat: 3, serving: '200g' },
  { id: 'tesco_meal', name: 'Tesco Chicken Tikka & Rice', calories: 450, protein: 28, carbs: 55, fat: 12, serving: '1 meal' },
  { id: 'tesco_lasagne', name: 'Tesco Lasagne', calories: 520, protein: 22, carbs: 48, fat: 26, serving: '1 meal' },
  
  // === DRINKS ===
  { id: 'orange_juice', name: 'Orange Juice', calories: 112, protein: 2, carbs: 26, fat: 0, serving: '250ml' },
  { id: 'apple_juice', name: 'Apple Juice', calories: 117, protein: 0, carbs: 29, fat: 0, serving: '250ml' },
  { id: 'coke', name: 'Coca-Cola', calories: 139, protein: 0, carbs: 35, fat: 0, serving: '330ml' },
  { id: 'coke_zero', name: 'Coke Zero', calories: 0, protein: 0, carbs: 0, fat: 0, serving: '330ml' },
  { id: 'lucozade', name: 'Lucozade Sport', calories: 70, protein: 0, carbs: 17, fat: 0, serving: '500ml' },
  
  // === SNACKS ===
  { id: 'walkers_crisps', name: "Walkers Crisps (grab bag)", calories: 253, protein: 3, carbs: 25, fat: 16, serving: '50g' },
  { id: 'dairy_milk', name: 'Cadbury Dairy Milk', calories: 240, protein: 4, carbs: 26, fat: 14, serving: '45g bar' },
  { id: 'kitkat', name: 'KitKat 4 Finger', calories: 218, protein: 3, carbs: 27, fat: 11, serving: '1 bar' },
  { id: 'twix', name: 'Twix', calories: 250, protein: 3, carbs: 33, fat: 12, serving: '50g' },
  { id: 'snickers', name: 'Snickers', calories: 245, protein: 4, carbs: 31, fat: 12, serving: '48g' },
  { id: 'mars', name: 'Mars Bar', calories: 228, protein: 2, carbs: 36, fat: 9, serving: '51g' },
  { id: 'nakd_bar', name: 'Nakd Bar', calories: 140, protein: 3, carbs: 22, fat: 5, serving: '35g' },
  { id: 'belvita', name: 'Belvita Breakfast', calories: 224, protein: 4, carbs: 36, fat: 8, serving: '4 biscuits' },
  { id: 'rice_cakes', name: 'Rice Cakes (2)', calories: 54, protein: 1, carbs: 12, fat: 0, serving: '2 cakes' },
  
  // === TAKEAWAY ===
  { id: 'mcdonalds_bigmac', name: "McDonald's Big Mac", calories: 508, protein: 25, carbs: 43, fat: 25, serving: '1 burger' },
  { id: 'mcdonalds_nuggets', name: "McDonald's Nuggets (6)", calories: 259, protein: 15, carbs: 16, fat: 15, serving: '6 nuggets' },
  { id: 'mcdonalds_fries', name: "McDonald's Medium Fries", calories: 337, protein: 4, carbs: 42, fat: 17, serving: '1 portion' },
  { id: 'nandos_chicken', name: "Nando's Butterfly Chicken", calories: 348, protein: 64, carbs: 0, fat: 10, serving: '1 portion' },
  { id: 'nandos_chips', name: "Nando's Peri Peri Chips", calories: 392, protein: 5, carbs: 50, fat: 19, serving: '1 portion' },
  { id: 'kfc_2piece', name: 'KFC 2-Piece', calories: 490, protein: 35, carbs: 16, fat: 32, serving: '2 pieces' },
  { id: 'dominos_slice', name: "Domino's Pizza (slice)", calories: 200, protein: 8, carbs: 24, fat: 8, serving: '1 slice' },
  { id: 'greggs_sausage', name: 'Greggs Sausage Roll', calories: 327, protein: 7, carbs: 25, fat: 22, serving: '1 roll' },
  { id: 'greggs_steak', name: 'Greggs Steak Bake', calories: 408, protein: 14, carbs: 34, fat: 24, serving: '1 bake' },
  { id: 'chinese_rice', name: 'Chinese Egg Fried Rice', calories: 186, protein: 5, carbs: 26, fat: 7, serving: '100g' },
  { id: 'chinese_chow', name: 'Chicken Chow Mein', calories: 140, protein: 10, carbs: 14, fat: 5, serving: '100g' },
  { id: 'indian_tikka', name: 'Chicken Tikka Masala', calories: 150, protein: 12, carbs: 8, fat: 8, serving: '100g' },
  { id: 'kebab_chicken', name: 'Chicken Shish Kebab', calories: 350, protein: 40, carbs: 5, fat: 18, serving: '1 portion' },
  
  // === COFFEE SHOPS ===
  { id: 'costa_latte', name: 'Costa Latte (medium)', calories: 151, protein: 8, carbs: 14, fat: 6, serving: '1 drink' },
  { id: 'costa_cappuccino', name: 'Costa Cappuccino', calories: 117, protein: 7, carbs: 11, fat: 5, serving: '1 drink' },
  { id: 'costa_americano', name: 'Costa Americano', calories: 6, protein: 0, carbs: 1, fat: 0, serving: '1 drink' },
  { id: 'starbucks_latte', name: 'Starbucks Latte (grande)', calories: 190, protein: 13, carbs: 18, fat: 7, serving: '1 drink' },
  { id: 'starbucks_frap', name: 'Starbucks Frappuccino', calories: 400, protein: 5, carbs: 65, fat: 15, serving: '1 drink' },
];

const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

export const CaloriesScreen = () => {
  const { 
    userData, 
    foodLog = [], 
    addFoodEntry, 
    removeFoodEntry,
    loggingStreak = 0,
    level = 1,
  } = useStore();
  
  const [permission, requestPermission] = useCameraPermissions();
  
  const [selectedMeal, setSelectedMeal] = useState('Breakfast');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualCalories, setManualCalories] = useState('');
  const [manualProtein, setManualProtein] = useState('');
  const [manualCarbs, setManualCarbs] = useState('');
  const [manualFat, setManualFat] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [servingMultiplier, setServingMultiplier] = useState('1');
  const [scannedFood, setScannedFood] = useState(null);
  const [onlineResults, setOnlineResults] = useState([]);
  const [searchingOnline, setSearchingOnline] = useState(false);
  const [showOnlineResults, setShowOnlineResults] = useState(false);
  
  const [showCelebration, setShowCelebration] = useState(false);
  const celebrationAnim = useState(new Animated.Value(0))[0];
  
  const isCutting = userData?.goal === 'cut' || userData?.goal === 'lose' || true;
  
  const today = new Date().toDateString();
  const todayLog = (foodLog || []).filter(entry => 
    new Date(entry.date).toDateString() === today
  );
  
  const totalCalories = todayLog.reduce((sum, entry) => sum + entry.calories, 0);
  const totalProtein = todayLog.reduce((sum, entry) => sum + (entry.protein || 0), 0);
  const totalCarbs = todayLog.reduce((sum, entry) => sum + (entry.carbs || 0), 0);
  const totalFat = todayLog.reduce((sum, entry) => sum + (entry.fat || 0), 0);
  
  const calorieTarget = userData?.calories || 2400;
  const proteinTarget = userData?.protein || 180;
  const carbTarget = userData?.carbs || 200;
  const fatTarget = userData?.fat || 80;
  
  const remaining = calorieTarget - totalCalories;
  
  useEffect(() => {
    if (totalProtein >= proteinTarget && !showCelebration && todayLog.length > 0) {
      setShowCelebration(true);
      Animated.sequence([
        Animated.timing(celebrationAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.delay(2000),
        Animated.timing(celebrationAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
      ]).start(() => setShowCelebration(false));
    }
  }, [totalProtein, proteinTarget]);
  
  const filteredFoods = PRESET_FOODS.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const logByMeal = MEALS.reduce((acc, meal) => {
    acc[meal] = todayLog.filter(entry => entry.meal === meal);
    return acc;
  }, {});
  
  // Barcode scanner handler
  const handleBarCodeScanned = async (scanResult) => {
    if (scanned || loading) return;
    
    const barcode = scanResult.data;
    setScanned(true);
    setLoading(true);
    
    try {
      const response = await fetch(
        `https://uk.openfoodfacts.org/api/v0/product/${barcode}.json`
      );
      const result = await response.json();
      
      if (result.status === 1 && result.product) {
        const product = result.product;
        const nutrients = product.nutriments || {};
        
        setScannedFood({
          barcode,
          name: product.product_name || 'Unknown Product',
          brand: product.brands || '',
          calories: Math.round(nutrients['energy-kcal_100g'] || 0),
          protein: Math.round(nutrients.proteins_100g || 0),
          carbs: Math.round(nutrients.carbohydrates_100g || 0),
          fat: Math.round(nutrients.fat_100g || 0),
          serving: '100g',
          per100g: true,
        });
        setServingMultiplier('100');
        setShowScanner(false);
        setShowAddModal(true);
      } else {
        Alert.alert('Product Not Found', 'Try adding it manually.', [
          { text: 'Cancel', onPress: () => setShowScanner(false) },
          { text: 'Add Manually', onPress: () => {
            setShowScanner(false);
            setShowAddModal(true);
          }}
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to look up product.');
      setShowScanner(false);
    } finally {
      setLoading(false);
    }
  };
  
  // Online search
  const searchOnline = async () => {
    if (!searchQuery || searchQuery.length < 2) {
      Alert.alert('Search', 'Enter at least 2 characters.');
      return;
    }
    
    setSearchingOnline(true);
    setShowOnlineResults(true);
    
    try {
      const response = await fetch(
        `https://uk.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(searchQuery)}&search_simple=1&action=process&json=true&page_size=30&fields=product_name,brands,nutriments,code`
      );
      const data = await response.json();
      
      if (data.products && data.products.length > 0) {
        const results = data.products
          .filter(p => p.product_name && p.nutriments)
          .map(p => ({
            id: p.code || Math.random().toString(),
            name: p.product_name,
            brand: p.brands || '',
            calories: Math.round(p.nutriments['energy-kcal_100g'] || 0),
            protein: Math.round(p.nutriments.proteins_100g || 0),
            carbs: Math.round(p.nutriments.carbohydrates_100g || 0),
            fat: Math.round(p.nutriments.fat_100g || 0),
            serving: '100g',
            per100g: true,
          }))
          .filter(p => p.calories > 0);
        
        setOnlineResults(results);
      } else {
        setOnlineResults([]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to search.');
      setOnlineResults([]);
    } finally {
      setSearchingOnline(false);
    }
  };
  
  const handleLogFood = (food, multiplier = 1) => {
    addFoodEntry({
      id: Date.now().toString(),
      name: food.name,
      calories: Math.round(food.calories * multiplier),
      protein: Math.round((food.protein || 0) * multiplier),
      carbs: Math.round((food.carbs || 0) * multiplier),
      fat: Math.round((food.fat || 0) * multiplier),
      serving: multiplier === 1 ? food.serving : `${multiplier}x ${food.serving}`,
      meal: selectedMeal,
      date: new Date().toISOString(),
    });
    setShowAddModal(false);
    setSelectedFood(null);
    setServingMultiplier('1');
  };
  
  const handleLogScanned = () => {
    if (!scannedFood) return;
    const grams = parseFloat(servingMultiplier) || 100;
    const mult = grams / 100;
    
    addFoodEntry({
      id: Date.now().toString(),
      name: scannedFood.brand ? `${scannedFood.brand} ${scannedFood.name}` : scannedFood.name,
      calories: Math.round(scannedFood.calories * mult),
      protein: Math.round(scannedFood.protein * mult),
      carbs: Math.round(scannedFood.carbs * mult),
      fat: Math.round(scannedFood.fat * mult),
      serving: `${grams}g`,
      meal: selectedMeal,
      date: new Date().toISOString(),
    });
    setShowAddModal(false);
    setScannedFood(null);
    setServingMultiplier('1');
  };
  
  const handleLogManual = () => {
    if (!manualName || !manualCalories) {
      Alert.alert('Missing Info', 'Enter name and calories.');
      return;
    }
    addFoodEntry({
      id: Date.now().toString(),
      name: manualName,
      calories: Math.round(parseFloat(manualCalories)),
      protein: Math.round(parseFloat(manualProtein) || 0),
      carbs: Math.round(parseFloat(manualCarbs) || 0),
      fat: Math.round(parseFloat(manualFat) || 0),
      serving: '1 serving',
      meal: selectedMeal,
      date: new Date().toISOString(),
    });
    setShowAddModal(false);
    setManualName('');
    setManualCalories('');
    setManualProtein('');
    setManualCarbs('');
    setManualFat('');
  };
  
  const handleDeleteEntry = (entryId) => {
    Alert.alert('Remove?', '', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeFoodEntry(entryId) }
    ]);
  };
  
  const openScanner = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permission Denied', 'Camera access required for barcode scanning.');
        return;
      }
    }
    setScanned(false);
    setShowScanner(true);
  };
  
  return (
    <SafeAreaView style={styles.container}>
      {showCelebration && (
        <Animated.View style={[styles.celebration, { opacity: celebrationAnim }]}>
          <Ionicons name="checkmark-circle" size={60} color={COLORS.success} />
          <Text style={styles.celebrationText}>Protein target hit!</Text>
        </Animated.View>
      )}
      
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Today</Text>
          <View style={styles.headerBadges}>
            {loggingStreak > 0 && (
              <View style={styles.streakBadge}>
                <Ionicons name="flame" size={14} color="#f59e0b" />
                <Text style={styles.streakText}>{loggingStreak}</Text>
              </View>
            )}
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Lv.{level}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.calorieCard}>
          <View style={styles.calorieMain}>
            <Text style={[styles.calorieValue, remaining < 0 && styles.calorieOver]}>
              {Math.abs(remaining)}
            </Text>
            <Text style={styles.calorieLabel}>
              {isCutting 
                ? (remaining >= 0 ? 'kcal left' : 'kcal over')
                : (remaining >= 0 ? 'kcal to go' : 'kcal surplus')}
            </Text>
          </View>
          <View style={styles.calorieProgress}>
            <View style={[
              styles.calorieProgressFill, 
              { width: `${Math.min((totalCalories / calorieTarget) * 100, 100)}%` },
              totalCalories > calorieTarget && styles.calorieProgressOver
            ]} />
          </View>
          <Text style={styles.calorieSubtext}>{totalCalories} / {calorieTarget} kcal</Text>
        </View>
        
        <View style={styles.macroRow}>
          <View style={styles.macroItem}>
            <View style={styles.macroHeader}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.protein }]} />
              <Text style={styles.macroLabel}>Protein</Text>
            </View>
            <View style={styles.macroBarBg}>
              <View style={[styles.macroBarFill, { width: `${Math.min((totalProtein / proteinTarget) * 100, 100)}%`, backgroundColor: COLORS.protein }]} />
            </View>
            <Text style={[styles.macroValue, { color: COLORS.protein }]}>{totalProtein}<Text style={styles.macroTarget}>/{proteinTarget}g</Text></Text>
          </View>
          
          <View style={styles.macroItem}>
            <View style={styles.macroHeader}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.carbs }]} />
              <Text style={styles.macroLabel}>Carbs</Text>
            </View>
            <View style={styles.macroBarBg}>
              <View style={[styles.macroBarFill, { width: `${Math.min((totalCarbs / carbTarget) * 100, 100)}%`, backgroundColor: COLORS.carbs }]} />
            </View>
            <Text style={[styles.macroValue, { color: COLORS.carbs }]}>{totalCarbs}<Text style={styles.macroTarget}>/{carbTarget}g</Text></Text>
          </View>
          
          <View style={styles.macroItem}>
            <View style={styles.macroHeader}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.fat }]} />
              <Text style={styles.macroLabel}>Fat</Text>
            </View>
            <View style={styles.macroBarBg}>
              <View style={[styles.macroBarFill, { width: `${Math.min((totalFat / fatTarget) * 100, 100)}%`, backgroundColor: COLORS.fat }]} />
            </View>
            <Text style={[styles.macroValue, { color: COLORS.fat }]}>{totalFat}<Text style={styles.macroTarget}>/{fatTarget}g</Text></Text>
          </View>
        </View>
      </View>
      
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton} onPress={() => { setShowAddModal(true); setSearchQuery(''); setSelectedFood(null); setScannedFood(null); setShowOnlineResults(false); }}>
          <Ionicons name="add" size={22} color={COLORS.success} />
          <Text style={styles.actionText}>Add Food</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={openScanner}>
          <Ionicons name="scan-outline" size={20} color={COLORS.success} />
          <Text style={styles.actionText}>Scan</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.logContainer} showsVerticalScrollIndicator={false}>
        {MEALS.map(meal => (
          <View key={meal} style={styles.mealSection}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealTitle}>{meal}</Text>
              <Text style={styles.mealCalories}>{logByMeal[meal].reduce((s, e) => s + e.calories, 0)} kcal</Text>
            </View>
            {logByMeal[meal].length === 0 ? (
              <TouchableOpacity style={styles.emptyMeal} onPress={() => { setSelectedMeal(meal); setShowAddModal(true); }}>
                <Text style={styles.emptyMealText}>+ Add to {meal.toLowerCase()}</Text>
              </TouchableOpacity>
            ) : (
              logByMeal[meal].map(entry => (
                <TouchableOpacity key={entry.id} style={styles.foodEntry} onLongPress={() => handleDeleteEntry(entry.id)}>
                  <View style={styles.foodInfo}>
                    <Text style={styles.foodName}>{entry.name}</Text>
                    <Text style={styles.foodServing}>{entry.serving}</Text>
                  </View>
                  <View style={styles.foodMacros}>
                    <Text style={styles.foodCalories}>{entry.calories}</Text>
                    <View style={styles.foodMacroRow}>
                      <Text style={[styles.foodMacro, { color: COLORS.protein }]}>{entry.protein || 0}p</Text>
                      <Text style={[styles.foodMacro, { color: COLORS.carbs }]}>{entry.carbs || 0}c</Text>
                      <Text style={[styles.foodMacro, { color: COLORS.fat }]}>{entry.fat || 0}f</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
        ))}
        <View style={{ height: 120 }} />
      </ScrollView>
      
      {/* Add Food Modal */}
      <Modal visible={showAddModal} animationType="slide">
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => { setShowAddModal(false); setSelectedFood(null); setScannedFood(null); }}>
              <Text style={styles.modalClose}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add Food</Text>
            <View style={{ width: 60 }} />
          </View>
          
          <View style={styles.mealSelector}>
            {MEALS.map(meal => (
              <TouchableOpacity key={meal} style={[styles.mealTab, selectedMeal === meal && styles.mealTabActive]} onPress={() => setSelectedMeal(meal)}>
                <Text style={[styles.mealTabText, selectedMeal === meal && styles.mealTabTextActive]}>{meal}</Text>
              </TouchableOpacity>
            ))}
          </View>
          
          {!selectedFood && !scannedFood && (
            <View style={styles.searchContainer}>
              <View style={styles.searchRow}>
                <TextInput 
                  style={styles.searchInput} 
                  placeholder="Search foods..." 
                  placeholderTextColor="#52525b" 
                  value={searchQuery} 
                  onChangeText={(text) => { setSearchQuery(text); setShowOnlineResults(false); }}
                  onSubmitEditing={searchOnline}
                  returnKeyType="search"
                />
                <TouchableOpacity style={styles.searchBtn} onPress={searchOnline} disabled={searchingOnline}>
                  {searchingOnline ? <ActivityIndicator size="small" color="#fff" /> : <Ionicons name="search" size={18} color="#fff" />}
                </TouchableOpacity>
              </View>
              {showOnlineResults && (
                <TouchableOpacity onPress={() => setShowOnlineResults(false)}>
                  <Text style={styles.backLink}>Back to preset foods</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
          
          <ScrollView style={styles.foodList}>
            {scannedFood && (
              <View style={styles.selectedCard}>
                <Text style={styles.scannedBadge}>SCANNED</Text>
                <Text style={styles.selectedName}>{scannedFood.brand ? `${scannedFood.brand} - ` : ''}{scannedFood.name}</Text>
                <View style={styles.selectedMacroRow}>
                  <Text style={[styles.selectedMacro, { color: COLORS.protein }]}>{scannedFood.protein}g P</Text>
                  <Text style={[styles.selectedMacro, { color: COLORS.carbs }]}>{scannedFood.carbs}g C</Text>
                  <Text style={[styles.selectedMacro, { color: COLORS.fat }]}>{scannedFood.fat}g F</Text>
                  <Text style={styles.selectedMacro}>{scannedFood.calories} kcal</Text>
                </View>
                <Text style={styles.per100g}>per 100g</Text>
                
                <View style={styles.servingRow}>
                  <Text style={styles.servingLabel}>Grams:</Text>
                  <View style={styles.servingControls}>
                    <TouchableOpacity style={styles.servingBtn} onPress={() => { const g = parseFloat(servingMultiplier) || 100; if (g > 25) setServingMultiplier((g - 25).toString()); }}>
                      <Text style={styles.servingBtnText}>-</Text>
                    </TouchableOpacity>
                    <TextInput style={styles.servingInput} value={servingMultiplier} onChangeText={setServingMultiplier} keyboardType="decimal-pad" />
                    <TouchableOpacity style={styles.servingBtn} onPress={() => { const g = parseFloat(servingMultiplier) || 100; setServingMultiplier((g + 25).toString()); }}>
                      <Text style={styles.servingBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                
                <Text style={styles.totalCalc}>= {Math.round(scannedFood.calories * ((parseFloat(servingMultiplier) || 100) / 100))} kcal</Text>
                <TouchableOpacity style={styles.logButton} onPress={handleLogScanned}>
                  <Text style={styles.logButtonText}>Log Food</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {selectedFood && !scannedFood && (
              <View style={styles.selectedCard}>
                <Text style={styles.selectedName}>{selectedFood.name}</Text>
                <View style={styles.selectedMacroRow}>
                  <Text style={[styles.selectedMacro, { color: COLORS.protein }]}>{selectedFood.protein}g P</Text>
                  <Text style={[styles.selectedMacro, { color: COLORS.carbs }]}>{selectedFood.carbs || 0}g C</Text>
                  <Text style={[styles.selectedMacro, { color: COLORS.fat }]}>{selectedFood.fat || 0}g F</Text>
                  <Text style={styles.selectedMacro}>{selectedFood.calories} kcal</Text>
                </View>
                <Text style={styles.per100g}>per {selectedFood.serving}</Text>
                
                <View style={styles.servingRow}>
                  <Text style={styles.servingLabel}>Servings:</Text>
                  <View style={styles.servingControls}>
                    <TouchableOpacity style={styles.servingBtn} onPress={() => { const s = parseFloat(servingMultiplier) || 1; if (s > 0.5) setServingMultiplier((s - 0.5).toString()); }}>
                      <Text style={styles.servingBtnText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.servingValue}>{servingMultiplier}</Text>
                    <TouchableOpacity style={styles.servingBtn} onPress={() => { const s = parseFloat(servingMultiplier) || 1; setServingMultiplier((s + 0.5).toString()); }}>
                      <Text style={styles.servingBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                
                <Text style={styles.totalCalc}>= {Math.round(selectedFood.calories * (parseFloat(servingMultiplier) || 1))} kcal</Text>
                <TouchableOpacity style={styles.logButton} onPress={() => handleLogFood(selectedFood, parseFloat(servingMultiplier) || 1)}>
                  <Text style={styles.logButtonText}>Log Food</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {!selectedFood && !scannedFood && (
              <>
                {showOnlineResults ? (
                  <>
                    <Text style={styles.sectionTitle}>{searchingOnline ? 'Searching...' : `Results for "${searchQuery}"`}</Text>
                    {onlineResults.length === 0 && !searchingOnline && <Text style={styles.noResults}>No products found.</Text>}
                    {onlineResults.map(food => (
                      <TouchableOpacity key={food.id} style={styles.foodListItem} onPress={() => { setScannedFood(food); setServingMultiplier('100'); }}>
                        <View style={styles.foodListInfo}>
                          <Text style={styles.foodListName}>{food.brand ? `${food.brand} - ` : ''}{food.name}</Text>
                          <View style={styles.foodListMacroRow}>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.protein }]}>{food.protein}p</Text>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.carbs }]}>{food.carbs}c</Text>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.fat }]}>{food.fat}f</Text>
                          </View>
                        </View>
                        <Text style={styles.foodListCalories}>{food.calories}</Text>
                      </TouchableOpacity>
                    ))}
                  </>
                ) : (
                  <>
                    <Text style={styles.sectionTitle}>{searchQuery ? `"${searchQuery}"` : 'Quick Add'}</Text>
                    {filteredFoods.slice(0, 25).map(food => (
                      <TouchableOpacity key={food.id} style={styles.foodListItem} onPress={() => { setSelectedFood(food); setServingMultiplier('1'); }}>
                        <View style={styles.foodListInfo}>
                          <Text style={styles.foodListName}>{food.name}</Text>
                          <View style={styles.foodListMacroRow}>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.protein }]}>{food.protein}p</Text>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.carbs }]}>{food.carbs || 0}c</Text>
                            <Text style={[styles.foodListMacroItem, { color: COLORS.fat }]}>{food.fat || 0}f</Text>
                          </View>
                        </View>
                        <Text style={styles.foodListCalories}>{food.calories}</Text>
                      </TouchableOpacity>
                    ))}
                    
                    {searchQuery.length >= 2 && (
                      <TouchableOpacity style={styles.searchOnlineCard} onPress={searchOnline}>
                        <View style={styles.searchOnlineRow}>
                          <Ionicons name="search" size={16} color="#fff" />
                          <Text style={styles.searchOnlineText}>Search "{searchQuery}" online</Text>
                        </View>
                        <Text style={styles.searchOnlineSub}>3M+ products</Text>
                      </TouchableOpacity>
                    )}
                  </>
                )}
                
                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Manual Entry</Text>
                <View style={styles.manualEntry}>
                  <TextInput style={styles.manualInput} placeholder="Food name" placeholderTextColor="#52525b" value={manualName} onChangeText={setManualName} />
                  <View style={styles.manualRow}>
                    <TextInput style={[styles.manualInput, styles.manualInputSmall]} placeholder="Cals" placeholderTextColor="#52525b" value={manualCalories} onChangeText={setManualCalories} keyboardType="decimal-pad" />
                    <TextInput style={[styles.manualInput, styles.manualInputSmall, { borderColor: COLORS.protein }]} placeholder="P" placeholderTextColor={COLORS.protein} value={manualProtein} onChangeText={setManualProtein} keyboardType="decimal-pad" />
                    <TextInput style={[styles.manualInput, styles.manualInputSmall, { borderColor: COLORS.carbs }]} placeholder="C" placeholderTextColor={COLORS.carbs} value={manualCarbs} onChangeText={setManualCarbs} keyboardType="decimal-pad" />
                    <TextInput style={[styles.manualInput, styles.manualInputSmall, { borderColor: COLORS.fat }]} placeholder="F" placeholderTextColor={COLORS.fat} value={manualFat} onChangeText={setManualFat} keyboardType="decimal-pad" />
                  </View>
                  <TouchableOpacity style={[styles.logButton, (!manualName || !manualCalories) && styles.logButtonDisabled]} onPress={handleLogManual} disabled={!manualName || !manualCalories}>
                    <Text style={styles.logButtonText}>Log Entry</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </ScrollView>
        </SafeAreaView>
      </Modal>
      
      {/* Scanner Modal */}
      <Modal visible={showScanner} animationType="slide">
        <SafeAreaView style={styles.scannerContainer}>
          <View style={styles.scannerHeader}>
            <TouchableOpacity onPress={() => setShowScanner(false)}>
              <Text style={styles.scannerClose}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.scannerTitle}>Scan Barcode</Text>
            <View style={{ width: 60 }} />
          </View>
          
          {loading ? (
            <View style={styles.scannerLoading}>
              <ActivityIndicator size="large" color={COLORS.success} />
              <Text style={styles.scannerLoadingText}>Looking up product...</Text>
            </View>
          ) : (
            <CameraView
              style={styles.scanner}
              facing="back"
              barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'] }}
              onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
            />
          )}
          
          <View style={styles.scannerOverlay}>
            <View style={styles.scannerFrame} />
            <Text style={styles.scannerHint}>Point at barcode</Text>
          </View>
          
          {scanned && !loading && (
            <TouchableOpacity style={styles.scanAgain} onPress={() => setScanned(false)}>
              <Text style={styles.scanAgainText}>Scan Again</Text>
            </TouchableOpacity>
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  celebration: { position: 'absolute', top: '40%', left: 0, right: 0, alignItems: 'center', zIndex: 100 },
  celebrationText: { fontSize: 20, fontWeight: '700', color: COLORS.success, marginTop: 8 },
  
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerTitle: { fontSize: 28, fontWeight: '700', color: '#fff' },
  headerBadges: { flexDirection: 'row', gap: 8 },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#27272a', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  streakText: { fontSize: 14, fontWeight: '600', color: '#fff' },
  levelBadge: { backgroundColor: COLORS.success, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  levelText: { fontSize: 12, fontWeight: '700', color: '#fff' },
  
  calorieCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  calorieMain: { alignItems: 'center', marginBottom: 12 },
  calorieValue: { fontSize: 48, fontWeight: '700', color: '#fff' },
  calorieOver: { color: COLORS.caloriesOver },
  calorieLabel: { fontSize: 14, color: COLORS.textMuted, marginTop: 2 },
  calorieProgress: { height: 6, backgroundColor: COLORS.border, borderRadius: 3, overflow: 'hidden', marginBottom: 8 },
  calorieProgressFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: 3 },
  calorieProgressOver: { backgroundColor: COLORS.caloriesOver },
  calorieSubtext: { fontSize: 13, color: COLORS.textDim, textAlign: 'center' },
  
  macroRow: { flexDirection: 'row', gap: 8 },
  macroItem: { flex: 1, backgroundColor: COLORS.card, borderRadius: 12, padding: 10 },
  macroHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  macroDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  macroLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: '500' },
  macroBarBg: { height: 4, backgroundColor: COLORS.border, borderRadius: 2, overflow: 'hidden', marginBottom: 4 },
  macroBarFill: { height: '100%', borderRadius: 2 },
  macroValue: { fontSize: 13, fontWeight: '600' },
  macroTarget: { fontSize: 11, color: COLORS.textDim, fontWeight: '400' },
  
  actionRow: { flexDirection: 'row', paddingHorizontal: 20, gap: 10, marginBottom: 12 },
  actionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.card, borderRadius: 12, paddingVertical: 14, gap: 8 },
  actionText: { fontSize: 15, fontWeight: '600', color: '#fff' },
  
  logContainer: { flex: 1, paddingHorizontal: 20 },
  mealSection: { marginBottom: 16 },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  mealTitle: { fontSize: 15, fontWeight: '600', color: '#fff' },
  mealCalories: { fontSize: 13, color: COLORS.textMuted },
  emptyMeal: { backgroundColor: COLORS.card, borderRadius: 10, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, borderStyle: 'dashed' },
  emptyMealText: { fontSize: 14, color: COLORS.textDim },
  foodEntry: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 10, padding: 12, marginBottom: 6 },
  foodInfo: { flex: 1 },
  foodName: { fontSize: 14, fontWeight: '500', color: '#fff', marginBottom: 2 },
  foodServing: { fontSize: 12, color: COLORS.textMuted },
  foodMacros: { alignItems: 'flex-end' },
  foodCalories: { fontSize: 16, fontWeight: '600', color: '#fff' },
  foodMacroRow: { flexDirection: 'row', gap: 6, marginTop: 2 },
  foodMacro: { fontSize: 11, fontWeight: '500' },
  
  modalContainer: { flex: 1, backgroundColor: COLORS.background },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  modalClose: { fontSize: 16, color: COLORS.textMuted },
  modalTitle: { fontSize: 17, fontWeight: '600', color: '#fff' },
  mealSelector: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 10, gap: 6 },
  mealTab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: COLORS.card },
  mealTabActive: { backgroundColor: COLORS.success },
  mealTabText: { fontSize: 13, fontWeight: '600', color: COLORS.textMuted },
  mealTabTextActive: { color: '#fff' },
  
  searchContainer: { paddingHorizontal: 20, paddingBottom: 10 },
  searchRow: { flexDirection: 'row', gap: 8 },
  searchInput: { flex: 1, backgroundColor: COLORS.card, borderRadius: 10, paddingVertical: 12, paddingHorizontal: 14, fontSize: 15, color: '#fff' },
  searchBtn: { backgroundColor: COLORS.success, borderRadius: 10, paddingHorizontal: 16, alignItems: 'center', justifyContent: 'center' },
  backLink: { color: COLORS.success, fontSize: 14, marginTop: 10 },
  noResults: { color: COLORS.textMuted, textAlign: 'center', marginVertical: 20 },
  
  foodList: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: COLORS.textDim, marginBottom: 8, marginTop: 4 },
  foodListItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: 10, padding: 12, marginBottom: 6 },
  foodListInfo: { flex: 1 },
  foodListName: { fontSize: 14, fontWeight: '500', color: '#fff', marginBottom: 4 },
  foodListMacroRow: { flexDirection: 'row', gap: 8 },
  foodListMacroItem: { fontSize: 12, fontWeight: '500' },
  foodListCalories: { fontSize: 16, fontWeight: '600', color: '#fff' },
  
  selectedCard: { backgroundColor: COLORS.card, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: COLORS.success },
  scannedBadge: { fontSize: 10, fontWeight: '700', color: COLORS.success, letterSpacing: 1, marginBottom: 4 },
  selectedName: { fontSize: 17, fontWeight: '600', color: '#fff', marginBottom: 8 },
  selectedMacroRow: { flexDirection: 'row', gap: 12, marginBottom: 4 },
  selectedMacro: { fontSize: 14, fontWeight: '500', color: '#fff' },
  per100g: { fontSize: 12, color: COLORS.textMuted, marginBottom: 16 },
  servingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  servingLabel: { fontSize: 14, color: COLORS.textMuted },
  servingControls: { flexDirection: 'row', alignItems: 'center' },
  servingBtn: { width: 40, height: 40, backgroundColor: COLORS.border, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  servingBtnText: { fontSize: 20, fontWeight: '600', color: '#fff' },
  servingValue: { width: 60, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#fff' },
  servingInput: { width: 70, textAlign: 'center', fontSize: 18, fontWeight: '600', color: '#fff', backgroundColor: COLORS.border, borderRadius: 8, paddingVertical: 8, marginHorizontal: 8 },
  totalCalc: { fontSize: 20, fontWeight: '700', color: COLORS.success, textAlign: 'center', marginBottom: 16 },
  logButton: { backgroundColor: COLORS.success, borderRadius: 10, paddingVertical: 14, alignItems: 'center' },
  logButtonDisabled: { backgroundColor: COLORS.border },
  logButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
  
  searchOnlineCard: { backgroundColor: COLORS.card, borderRadius: 12, padding: 14, marginTop: 12, borderWidth: 1, borderColor: COLORS.success, alignItems: 'center' },
  searchOnlineRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  searchOnlineText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  searchOnlineSub: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  
  manualEntry: { backgroundColor: COLORS.card, borderRadius: 12, padding: 14, marginBottom: 20 },
  manualInput: { backgroundColor: '#09090b', borderRadius: 8, paddingVertical: 10, paddingHorizontal: 12, fontSize: 14, color: '#fff', marginBottom: 8, borderWidth: 1, borderColor: COLORS.border },
  manualRow: { flexDirection: 'row', gap: 6 },
  manualInputSmall: { flex: 1 },
  
  scannerContainer: { flex: 1, backgroundColor: COLORS.background },
  scannerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, position: 'absolute', top: 40, left: 0, right: 0, zIndex: 10 },
  scannerClose: { fontSize: 16, color: '#fff', fontWeight: '600' },
  scannerTitle: { fontSize: 17, fontWeight: '600', color: '#fff' },
  scanner: { flex: 1 },
  scannerOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center' },
  scannerFrame: { width: 250, height: 150, borderWidth: 2, borderColor: COLORS.success, borderRadius: 12 },
  scannerHint: { marginTop: 20, fontSize: 16, color: '#fff', fontWeight: '500' },
  scannerLoading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scannerLoadingText: { marginTop: 16, fontSize: 16, color: COLORS.textMuted },
  scanAgain: { position: 'absolute', bottom: 50, left: 20, right: 20, backgroundColor: COLORS.success, borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  scanAgainText: { fontSize: 16, fontWeight: '600', color: '#fff' },
});

export default CaloriesScreen;
