import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../../store';

const COLORS = {
  protein: '#10b981',
  carbs: '#3b82f6',
  fat: '#f59e0b',
  success: '#10b981',
  background: '#000',
  card: '#18181b',
  border: '#27272a',
  textMuted: '#71717a',
  textDim: '#52525b',
};

export const HomeScreen = ({ navigation }) => {
  const { 
    userData, 
    foodLog = [],
    workoutHistory = [],
    weightHistory = [],
    prs = {},
    streak = 0,
    loggingStreak = 0,
  } = useStore();
  
  const today = new Date().toDateString();
  const todayLog = (foodLog || []).filter(entry => 
    new Date(entry.date).toDateString() === today
  );
  
  // Today's nutrition
  const totalCalories = todayLog.reduce((sum, entry) => sum + entry.calories, 0);
  const totalProtein = todayLog.reduce((sum, entry) => sum + (entry.protein || 0), 0);
  const totalCarbs = todayLog.reduce((sum, entry) => sum + (entry.carbs || 0), 0);
  const totalFat = todayLog.reduce((sum, entry) => sum + (entry.fat || 0), 0);
  
  const calorieTarget = userData?.calories || 2400;
  const proteinTarget = userData?.protein || 180;
  const carbTarget = userData?.carbs || 200;
  const fatTarget = userData?.fat || 80;
  
  const remaining = calorieTarget - totalCalories;
  const isCutting = userData?.goal === 'cut' || userData?.goal === 'lose' || true;
  
  // Latest weight
  const latestWeight = weightHistory.length > 0 
    ? weightHistory[weightHistory.length - 1] 
    : null;
  
  // Weekly challenges
  const weeklyProgress = useMemo(() => {
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - now.getDay());
    weekStart.setHours(0, 0, 0, 0);
    
    // Count workouts this week
    const workoutsThisWeek = workoutHistory.filter(w => {
      const date = new Date(w.date);
      return date >= weekStart;
    }).length;
    
    // Count days protein target hit
    const daysWithProteinHit = [];
    for (let i = 0; i < 7; i++) {
      const checkDate = new Date(weekStart);
      checkDate.setDate(weekStart.getDate() + i);
      const dayStr = checkDate.toDateString();
      
      const dayLog = foodLog.filter(entry => 
        new Date(entry.date).toDateString() === dayStr
      );
      const dayProtein = dayLog.reduce((sum, e) => sum + (e.protein || 0), 0);
      if (dayProtein >= proteinTarget) {
        daysWithProteinHit.push(dayStr);
      }
    }
    
    // Count days logged
    const daysLogged = new Set(
      foodLog
        .filter(entry => new Date(entry.date) >= weekStart)
        .map(entry => new Date(entry.date).toDateString())
    ).size;
    
    return { workoutsThisWeek, daysWithProteinHit: daysWithProteinHit.length, daysLogged };
  }, [workoutHistory, foodLog, proteinTarget]);
  
  // Recent PRs (last 7 days)
  const recentPRs = useMemo(() => {
    const recent = [];
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    Object.entries(prs).forEach(([exercise, pr]) => {
      if (pr.date && new Date(pr.date) >= sevenDaysAgo) {
        recent.push({ exercise, ...pr });
      }
    });
    return recent.slice(0, 3);
  }, [prs]);
  
  // Next workout
  const getNextWorkout = () => {
    const sequence = ['Push', 'Pull', 'Legs'];
    if (workoutHistory.length === 0) return 'Push';
    
    const lastWorkout = workoutHistory[workoutHistory.length - 1];
    const lastType = lastWorkout?.type || 'Legs';
    const lastIndex = sequence.indexOf(lastType);
    return sequence[(lastIndex + 1) % 3];
  };
  
  const nextWorkout = getNextWorkout();
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>
              {userData?.name ? `Hey, ${userData.name}` : 'Welcome back'}
            </Text>
            <Text style={styles.date}>
              {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}
            </Text>
          </View>
          {streak > 0 && (
            <View style={styles.streakBadge}>
              <Ionicons name="flame" size={16} color="#f59e0b" />
              <Text style={styles.streakText}>{streak} day streak</Text>
            </View>
          )}
        </View>
        
        {/* Calories & Macros Card */}
        <TouchableOpacity 
          style={styles.calorieCard}
          onPress={() => navigation.navigate('CaloriesTab')}
          activeOpacity={0.8}
        >
          <View style={styles.calorieHeader}>
            <Text style={styles.cardTitle}>Today's Nutrition</Text>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
          </View>
          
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
          
          <View style={styles.macroRow}>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.protein }]} />
              <Text style={styles.macroLabel}>Protein</Text>
              <Text style={[styles.macroValue, { color: COLORS.protein }]}>{totalProtein}/{proteinTarget}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.carbs }]} />
              <Text style={styles.macroLabel}>Carbs</Text>
              <Text style={[styles.macroValue, { color: COLORS.carbs }]}>{totalCarbs}/{carbTarget}g</Text>
            </View>
            <View style={styles.macroItem}>
              <View style={[styles.macroDot, { backgroundColor: COLORS.fat }]} />
              <Text style={styles.macroLabel}>Fat</Text>
              <Text style={[styles.macroValue, { color: COLORS.fat }]}>{totalFat}/{fatTarget}g</Text>
            </View>
          </View>
        </TouchableOpacity>
        
        {/* Weekly Challenges */}
        <View style={styles.challengesCard}>
          <Text style={styles.cardTitle}>Weekly Challenges</Text>
          
          <View style={styles.challengeRow}>
            <View style={styles.challengeItem}>
              <View style={styles.challengeProgress}>
                <Text style={styles.challengeCount}>{weeklyProgress.workoutsThisWeek}</Text>
                <Text style={styles.challengeTarget}>/4</Text>
              </View>
              <Text style={styles.challengeLabel}>Workouts</Text>
              <View style={styles.challengeBar}>
                <View style={[styles.challengeBarFill, { width: `${Math.min((weeklyProgress.workoutsThisWeek / 4) * 100, 100)}%` }]} />
              </View>
            </View>
            
            <View style={styles.challengeItem}>
              <View style={styles.challengeProgress}>
                <Text style={styles.challengeCount}>{weeklyProgress.daysWithProteinHit}</Text>
                <Text style={styles.challengeTarget}>/5</Text>
              </View>
              <Text style={styles.challengeLabel}>Protein Days</Text>
              <View style={styles.challengeBar}>
                <View style={[styles.challengeBarFill, { width: `${Math.min((weeklyProgress.daysWithProteinHit / 5) * 100, 100)}%`, backgroundColor: COLORS.protein }]} />
              </View>
            </View>
            
            <View style={styles.challengeItem}>
              <View style={styles.challengeProgress}>
                <Text style={styles.challengeCount}>{weeklyProgress.daysLogged}</Text>
                <Text style={styles.challengeTarget}>/7</Text>
              </View>
              <Text style={styles.challengeLabel}>Days Logged</Text>
              <View style={styles.challengeBar}>
                <View style={[styles.challengeBarFill, { width: `${Math.min((weeklyProgress.daysLogged / 7) * 100, 100)}%`, backgroundColor: COLORS.carbs }]} />
              </View>
            </View>
          </View>
        </View>
        
        {/* Next Workout */}
        <TouchableOpacity 
          style={styles.workoutCard}
          onPress={() => navigation.navigate('ActiveWorkout', { workoutType: nextWorkout })}
          activeOpacity={0.8}
        >
          <View style={styles.workoutLeft}>
            <View style={styles.workoutIconContainer}>
              <Ionicons name="barbell" size={24} color={COLORS.success} />
            </View>
            <View>
              <Text style={styles.workoutLabel}>Next Workout</Text>
              <Text style={styles.workoutType}>{nextWorkout} Day</Text>
            </View>
          </View>
          <View style={styles.startButton}>
            <Text style={styles.startButtonText}>Start</Text>
            <Ionicons name="play" size={16} color="#fff" />
          </View>
        </TouchableOpacity>
        
        {/* Today's Weight */}
        <View style={styles.weightCard}>
          <View style={styles.weightHeader}>
            <Ionicons name="scale-outline" size={20} color={COLORS.textMuted} />
            <Text style={styles.cardTitle}>Today's Weight</Text>
          </View>
          {latestWeight ? (
            <View style={styles.weightContent}>
              <Text style={styles.weightValue}>{latestWeight.weight}</Text>
              <Text style={styles.weightUnit}>kg</Text>
              {userData?.targetWeight && (
                <Text style={styles.weightTarget}>
                  Target: {userData.targetWeight}kg ({(latestWeight.weight - userData.targetWeight).toFixed(1)}kg to go)
                </Text>
              )}
            </View>
          ) : (
            <TouchableOpacity style={styles.addWeightBtn}>
              <Ionicons name="add" size={20} color={COLORS.success} />
              <Text style={styles.addWeightText}>Log today's weight</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {/* Recent PRs */}
        {recentPRs.length > 0 && (
          <View style={styles.prsCard}>
            <View style={styles.prsHeader}>
              <Ionicons name="trophy-outline" size={20} color="#f59e0b" />
              <Text style={styles.cardTitle}>Recent PRs</Text>
            </View>
            {recentPRs.map((pr, index) => (
              <View key={index} style={styles.prItem}>
                <Text style={styles.prExercise}>{pr.exercise}</Text>
                <Text style={styles.prValue}>{pr.weight}kg x {pr.reps}</Text>
              </View>
            ))}
          </View>
        )}
        
        {/* Stats Summary */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{workoutHistory.length}</Text>
            <Text style={styles.statLabel}>Total Workouts</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{Object.keys(prs).length}</Text>
            <Text style={styles.statLabel}>PRs Set</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{loggingStreak || 0}</Text>
            <Text style={styles.statLabel}>Log Streak</Text>
          </View>
        </View>
        
        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { paddingHorizontal: 20 },
  
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 16, marginBottom: 20 },
  greeting: { fontSize: 24, fontWeight: '700', color: '#fff' },
  date: { fontSize: 14, color: COLORS.textMuted, marginTop: 2 },
  streakBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: COLORS.card, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  streakText: { fontSize: 12, fontWeight: '600', color: '#fff' },
  
  // Calorie Card
  calorieCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  calorieHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 14, fontWeight: '600', color: '#fff' },
  calorieMain: { alignItems: 'center', marginBottom: 12 },
  calorieValue: { fontSize: 42, fontWeight: '700', color: '#fff' },
  calorieOver: { color: '#ef4444' },
  calorieLabel: { fontSize: 14, color: COLORS.textMuted },
  calorieProgress: { height: 6, backgroundColor: COLORS.border, borderRadius: 3, overflow: 'hidden', marginBottom: 16 },
  calorieProgressFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: 3 },
  calorieProgressOver: { backgroundColor: '#ef4444' },
  
  macroRow: { flexDirection: 'row', justifyContent: 'space-between' },
  macroItem: { alignItems: 'center', flex: 1 },
  macroDot: { width: 8, height: 8, borderRadius: 4, marginBottom: 4 },
  macroLabel: { fontSize: 11, color: COLORS.textMuted, marginBottom: 2 },
  macroValue: { fontSize: 13, fontWeight: '600' },
  
  // Challenges
  challengesCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  challengeRow: { flexDirection: 'row', marginTop: 12, gap: 10 },
  challengeItem: { flex: 1, alignItems: 'center' },
  challengeProgress: { flexDirection: 'row', alignItems: 'baseline' },
  challengeCount: { fontSize: 24, fontWeight: '700', color: '#fff' },
  challengeTarget: { fontSize: 14, color: COLORS.textDim },
  challengeLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2, marginBottom: 6 },
  challengeBar: { width: '100%', height: 4, backgroundColor: COLORS.border, borderRadius: 2, overflow: 'hidden' },
  challengeBarFill: { height: '100%', backgroundColor: COLORS.success, borderRadius: 2 },
  
  // Workout Card
  workoutCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  workoutLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  workoutIconContainer: { width: 48, height: 48, borderRadius: 12, backgroundColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  workoutLabel: { fontSize: 12, color: COLORS.textMuted },
  workoutType: { fontSize: 18, fontWeight: '600', color: '#fff' },
  startButton: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.success, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  startButtonText: { fontSize: 14, fontWeight: '600', color: '#fff' },
  
  // Weight Card
  weightCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  weightHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  weightContent: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap' },
  weightValue: { fontSize: 36, fontWeight: '700', color: '#fff' },
  weightUnit: { fontSize: 18, color: COLORS.textMuted, marginLeft: 4 },
  weightTarget: { width: '100%', fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  addWeightBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 8 },
  addWeightText: { fontSize: 14, color: COLORS.success },
  
  // PRs Card
  prsCard: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12 },
  prsHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  prItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  prExercise: { fontSize: 14, color: '#fff' },
  prValue: { fontSize: 14, fontWeight: '600', color: '#f59e0b' },
  
  // Stats Row
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  statCard: { flex: 1, backgroundColor: COLORS.card, borderRadius: 12, padding: 14, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '700', color: '#fff' },
  statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
});

export default HomeScreen;
