import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, 
  ScrollView, SafeAreaView, Alert, Modal, Image, Platform
} from 'react-native';
import { useStore } from '../../store';
import { Button, LastSessionBadge, EmptyState } from '../../components';
import { fmtTime, spacing, colors, radius, fontSize, fontWeight } from '../../utils';
import { exerciseDB } from '../../data';

export const ActiveWorkoutScreen = ({ navigation, route }) => {
  const { type, workoutDate: passedDate } = route.params;
  const { 
    currentExercises, 
    completeWorkout, 
    saveDraftWorkout,
    getLastSession,
    getProgressiveSuggestions,
    getExerciseAlternatives,
    swapExercise,
  } = useStore();
  
  const [logged, setLogged] = useState([]);
  const [completedSets, setCompletedSets] = useState({});
  const [activeEx, setActiveEx] = useState(null);
  const [activeSet, setActiveSet] = useState(1);
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [resting, setResting] = useState(false);
  const [restTime, setRestTime] = useState(60);
  
  // Workout date (from Home screen or default to today)
  const workoutDate = passedDate ? new Date(passedDate) : new Date();
  
  // Track last logged values per exercise for carry-over
  const [lastLoggedValues, setLastLoggedValues] = useState({});
  
  // Exercise swap modal state
  const [swapModalVisible, setSwapModalVisible] = useState(false);
  const [swapExerciseIndex, setSwapExerciseIndex] = useState(null);
  const [swapAlternatives, setSwapAlternatives] = useState([]);
  
  // Exercise info modal state
  const [infoModalVisible, setInfoModalVisible] = useState(false);
  const [infoExercise, setInfoExercise] = useState(null);
  
  // End workout confirmation modal (for Expo compatibility)
  const [endModalVisible, setEndModalVisible] = useState(false);
  
  // Get last session data for prefilling
  const [lastSessionData, setLastSessionData] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  
  // Use ref for timer to properly clean up
  const timerRef = useRef(null);
  
  const totalSets = currentExercises.reduce((s, e) => s + e.sets, 0);
  const progress = totalSets > 0 ? (logged.length / totalSets) * 100 : 0;
  
  // Auto-save draft every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (logged.length > 0) {
        saveDraftWorkout(logged);
      }
    }, 30000);
    
    return () => clearInterval(interval);
  }, [logged, saveDraftWorkout]);
  
  // Rest timer with proper cleanup
  useEffect(() => {
    if (resting && restTime > 0) {
      timerRef.current = setTimeout(() => setRestTime(r => r - 1), 1000);
    } else if (restTime === 0 && resting) {
      setResting(false);
      setRestTime(60);
    }
    
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [resting, restTime]);
  
  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);
  
  // Handle exercise selection
  const handleSelect = (ex, idx) => {
    const done = completedSets[idx] || 0;
    if (done >= ex.sets) return;
    
    const lastData = getLastSession(ex.id);
    const progSuggestion = getProgressiveSuggestions(ex.id);
    
    setActiveEx({ ...ex, idx });
    setActiveSet(done + 1);
    
    // Carry over from previous set in this workout, or use last session data
    const previouslyLogged = lastLoggedValues[ex.id];
    if (previouslyLogged) {
      // Use values from previous set in this workout
      setReps(previouslyLogged.reps.toString());
      setWeight(previouslyLogged.weight.toString());
    } else if (lastData && lastData.commonWeight) {
      // Use last session data
      setReps('10');
      setWeight(lastData.commonWeight.toString());
    } else {
      // Defaults
      setReps('10');
      setWeight('');
    }
    
    setLastSessionData(lastData);
    setSuggestion(progSuggestion);
  };
  
  // Cancel active exercise - FIXED
  const handleCancelExercise = () => {
    setActiveEx(null);
    setLastSessionData(null);
    setSuggestion(null);
    setReps('');
    setWeight('');
  };
  
  // Log a set
  const handleLog = () => {
    if (!reps || !weight || !activeEx) return;
    
    const parsedReps = parseInt(reps, 10);
    const parsedWeight = parseFloat(weight);
    
    if (isNaN(parsedReps) || parsedReps <= 0) {
      Alert.alert('Invalid Reps', 'Please enter a valid number of reps.');
      return;
    }
    if (isNaN(parsedWeight) || parsedWeight <= 0) {
      Alert.alert('Invalid Weight', 'Please enter a valid weight.');
      return;
    }
    
    const data = exerciseDB[activeEx.id] || { name: activeEx.name || activeEx.id };
    
    // Use workoutDate but keep current time for ordering
    const logTimestamp = new Date(workoutDate);
    const now = new Date();
    logTimestamp.setHours(now.getHours(), now.getMinutes(), now.getSeconds());
    
    const newLog = {
      exercise: data.name,
      exerciseId: activeEx.id,
      set: activeSet,
      reps: parsedReps,
      weight: parsedWeight,
      timestamp: logTimestamp.toISOString(),
    };
    
    const newLogged = [...logged, newLog];
    setLogged(newLogged);
    
    // Save values for carry-over to next set
    setLastLoggedValues(prev => ({
      ...prev,
      [activeEx.id]: { reps: parsedReps, weight: parsedWeight }
    }));
    
    const newCompleted = {
      ...completedSets,
      [activeEx.idx]: (completedSets[activeEx.idx] || 0) + 1,
    };
    setCompletedSets(newCompleted);
    
    const totalDone = Object.values(newCompleted).reduce((a, b) => a + b, 0);
    
    if (totalDone >= totalSets) {
      Alert.alert(
        'Complete Workout?',
        `You've finished all ${totalSets} sets. Complete this workout?`,
        [
          { 
            text: 'Review First', 
            style: 'cancel',
            onPress: handleCancelExercise
          },
          { 
            text: 'Complete', 
            onPress: () => {
              completeWorkout(newLogged);
              navigation.replace('WorkoutComplete');
            }
          },
        ]
      );
    } else {
      handleCancelExercise();
      setResting(true);
    }
  };
  
  // End workout - FIXED for Expo
  const handleEndWorkout = () => {
    // Clean up timer first
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setResting(false);
    setEndModalVisible(true);
  };
  
  const handleEndAction = (action) => {
    setEndModalVisible(false);
    
    if (action === 'continue') {
      return;
    }
    
    if (action === 'draft') {
      saveDraftWorkout(logged);
      navigation.goBack();
    } else if (action === 'complete') {
      completeWorkout(logged);
      navigation.replace('WorkoutComplete');
    } else if (action === 'discard') {
      navigation.goBack();
    }
  };
  
  // Open swap modal for exercise
  const handleOpenSwap = (exerciseIndex) => {
    const exercise = currentExercises[exerciseIndex];
    if (!exercise) return;
    
    const alternatives = getExerciseAlternatives(exercise.id);
    if (!alternatives || alternatives.length === 0) {
      Alert.alert(
        'No Alternatives',
        'No alternative exercises available for this movement.',
        [{ text: 'OK' }]
      );
      return;
    }
    
    setSwapExerciseIndex(exerciseIndex);
    setSwapAlternatives(alternatives);
    setSwapModalVisible(true);
  };
  
  // Swap exercise
  const handleSwapExercise = (newExerciseId) => {
    if (swapExerciseIndex !== null) {
      swapExercise(swapExerciseIndex, newExerciseId);
      setSwapModalVisible(false);
      setSwapExerciseIndex(null);
      setSwapAlternatives([]);
    }
  };
  
  // Open info modal for exercise
  const handleOpenInfo = (exerciseId) => {
    const data = exerciseDB[exerciseId];
    if (data) {
      setInfoExercise({ id: exerciseId, ...data });
      setInfoModalVisible(true);
    }
  };
  
  const isComplete = (i, ex) => (completedSets[i] || 0) >= ex.sets;
  
  // Empty state
  if (currentExercises.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          icon="+"
          title="No exercises selected"
          message="Add some exercises to your workout to get started"
          actionLabel="Go Back"
          onAction={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }
  
  // Get current exercise data for image
  const activeExData = activeEx ? exerciseDB[activeEx.id] : null;
  
  // Format date for display
  const formatDate = (date) => {
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const isYesterday = date.toDateString() === yesterday.toDateString();
    
    if (isToday) return 'Today';
    if (isYesterday) return 'Yesterday';
    
    return date.toLocaleDateString('en-GB', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    });
  };
  
  return (
    <SafeAreaView style={styles.container}>
      {/* Date display (selected on Home screen) */}
      <View style={styles.dateHeader}>
        <Text style={styles.dateHeaderText}>{formatDate(workoutDate)}</Text>
      </View>
      
      {/* Progress bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressHeader}>
          <Text style={styles.workoutType}>{type} Day</Text>
          <Text style={styles.progressText}>{logged.length} / {totalSets} sets</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>
      
      {/* Main content area */}
      {resting && !activeEx ? (
        <View style={styles.restScreen}>
          <Text style={styles.restLabel}>REST</Text>
          <Text style={styles.restTimer}>{fmtTime(restTime)}</Text>
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={() => { setResting(false); setRestTime(60); }}
          >
            <Text style={styles.skipButtonText}>Skip Rest</Text>
          </TouchableOpacity>
        </View>
      ) : activeEx ? (
        /* Compact logging panel */
        <View style={styles.logPanel}>
          {/* Top row: Image, exercise info, cancel */}
          <View style={styles.logPanelHeader}>
            <TouchableOpacity onPress={() => handleOpenInfo(activeEx.id)}>
              {activeExData?.media ? (
                <Image 
                  source={activeExData.media} 
                  style={styles.logPanelImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.logPanelImagePlaceholder} />
              )}
            </TouchableOpacity>
            
            <View style={styles.logPanelInfo}>
              <Text style={styles.logPanelExercise} numberOfLines={1}>
                {exerciseDB[activeEx.id]?.name || activeEx.id}
              </Text>
              <Text style={styles.logPanelSet}>
                Set {activeSet}/{activeEx.sets} • Target: {activeEx.reps}
                {lastLoggedValues[activeEx.id] && activeSet > 1 && (
                  `  •  Last: ${lastLoggedValues[activeEx.id].reps}×${lastLoggedValues[activeEx.id].weight}kg`
                )}
              </Text>
            </View>
            
            <TouchableOpacity 
              style={styles.logPanelClose}
              onPress={handleCancelExercise}
            >
              <Text style={styles.logPanelCloseText}>✕</Text>
            </TouchableOpacity>
          </View>
          
          {/* Input row: Reps +/- + Weight +/- + Log button */}
          <View style={styles.logPanelInputs}>
            <View style={styles.logPanelReps}>
              <Text style={styles.logPanelInputLabel}>REPS</Text>
              <View style={styles.inputRow}>
                <TouchableOpacity 
                  style={styles.inputButton}
                  onPress={() => {
                    const current = parseInt(reps) || 10;
                    if (current > 1) setReps((current - 1).toString());
                  }}
                >
                  <Text style={styles.inputButtonText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.inputValue}>{reps || '10'}</Text>
                <TouchableOpacity 
                  style={styles.inputButton}
                  onPress={() => {
                    const current = parseInt(reps) || 10;
                    if (current < 30) setReps((current + 1).toString());
                  }}
                >
                  <Text style={styles.inputButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <View style={styles.logPanelWeight}>
              <Text style={styles.logPanelInputLabel}>KG</Text>
              <View style={styles.inputRow}>
                <TouchableOpacity 
                  style={styles.inputButton}
                  onPress={() => {
                    const current = parseFloat(weight) || 0;
                    if (current >= 2.5) setWeight((current - 2.5).toString());
                  }}
                >
                  <Text style={styles.inputButtonText}>−</Text>
                </TouchableOpacity>
                <TextInput
                  style={styles.inputValueEditable}
                  value={weight}
                  onChangeText={setWeight}
                  placeholder="0"
                  placeholderTextColor={colors.textDisabled}
                  keyboardType="decimal-pad"
                />
                <TouchableOpacity 
                  style={styles.inputButton}
                  onPress={() => {
                    const current = parseFloat(weight) || 0;
                    setWeight((current + 2.5).toString());
                  }}
                >
                  <Text style={styles.inputButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
            
            <TouchableOpacity 
              style={[styles.logPanelButton, (!reps || !weight) && styles.logPanelButtonDisabled]}
              onPress={handleLog} 
              disabled={!reps || !weight}
            >
              <Text style={[styles.logPanelButtonText, (!reps || !weight) && styles.logPanelButtonTextDisabled]}>
                Log
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.emptyLog}>
          <Text style={styles.emptyLogText}>Tap any exercise to log</Text>
        </View>
      )}
      
      {/* Exercise list */}
      <ScrollView style={styles.exerciseList}>
        {currentExercises.map((ex, i) => {
          const data = exerciseDB[ex.id] || { name: ex.name || ex.id };
          const done = completedSets[i] || 0;
          const complete = isComplete(i, ex);
          const isActive = activeEx && activeEx.idx === i;
          
          return (
            <View
              key={i}
              style={[
                styles.exerciseRow,
                complete && styles.exerciseRowComplete,
                isActive && styles.exerciseRowActive
              ]}
            >
              {/* Thumbnail - opens info modal */}
              <TouchableOpacity 
                style={styles.thumbnailWrapper}
                onPress={() => handleOpenInfo(ex.id)}
                activeOpacity={0.7}
              >
                {data.media ? (
                  <Image 
                    source={data.media} 
                    style={styles.exerciseThumbnail}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.exerciseThumbnailFallback}>
                    <Text style={styles.thumbnailFallbackText}>{i + 1}</Text>
                  </View>
                )}
                {complete && (
                  <View style={styles.completedOverlay}>
                    <Text style={styles.completedCheck}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
              
              {/* Exercise info - taps to log */}
              <TouchableOpacity
                style={styles.exerciseTextArea}
                onPress={() => !complete && handleSelect(ex, i)}
                disabled={complete}
                activeOpacity={complete ? 1 : 0.7}
              >
                <Text style={[styles.exerciseRowName, complete && styles.exerciseRowNameDone]} numberOfLines={1}>
                  {data.name}
                </Text>
                <Text style={styles.exerciseRowProgress}>{done}/{ex.sets} sets</Text>
              </TouchableOpacity>
              
              {/* Action buttons */}
              {!complete && (
                <View style={styles.exerciseActions}>
                  <TouchableOpacity 
                    style={styles.actionBtnInfo}
                    onPress={() => handleOpenInfo(ex.id)}
                  >
                    <Text style={styles.actionBtnInfoText}>Info</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionBtnSwap}
                    onPress={() => handleOpenSwap(i)}
                  >
                    <Text style={styles.actionBtnSwapText}>Swap</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
      
      {/* Bottom bar - End workout button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.endButton} 
          onPress={handleEndWorkout}
        >
          <Text style={styles.endText}>End Workout</Text>
        </TouchableOpacity>
      </View>
      
      {/* End Workout Modal - for Expo compatibility */}
      <Modal
        visible={endModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setEndModalVisible(false)}
      >
        <View style={styles.endModalOverlay}>
          <View style={styles.endModalContent}>
            <Text style={styles.endModalTitle}>
              {logged.length > 0 ? 'End Workout' : 'Discard Workout?'}
            </Text>
            <Text style={styles.endModalMessage}>
              {logged.length > 0 
                ? `You've completed ${logged.length} sets. What would you like to do?`
                : 'No sets logged. Are you sure you want to exit?'
              }
            </Text>
            
            {logged.length > 0 ? (
              <>
                <TouchableOpacity 
                  style={styles.endModalButton}
                  onPress={() => handleEndAction('complete')}
                >
                  <Text style={styles.endModalButtonText}>Complete & Save</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.endModalButton}
                  onPress={() => handleEndAction('draft')}
                >
                  <Text style={styles.endModalButtonText}>Save as Draft</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.endModalButton, styles.endModalButtonCancel]}
                  onPress={() => handleEndAction('continue')}
                >
                  <Text style={styles.endModalButtonTextCancel}>Continue Workout</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity 
                  style={[styles.endModalButton, styles.endModalButtonDanger]}
                  onPress={() => handleEndAction('discard')}
                >
                  <Text style={styles.endModalButtonText}>Discard</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.endModalButton, styles.endModalButtonCancel]}
                  onPress={() => handleEndAction('continue')}
                >
                  <Text style={styles.endModalButtonTextCancel}>Continue</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
      
      {/* Exercise Swap Modal */}
      <Modal
        visible={swapModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSwapModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Swap Exercise</Text>
            <TouchableOpacity onPress={() => setSwapModalVisible(false)}>
              <Text style={styles.modalClose}>×</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.modalSubtitle}>
            Choose an alternative for:{'\n'}
            <Text style={styles.modalExerciseName}>
              {swapExerciseIndex !== null && currentExercises[swapExerciseIndex] 
                ? exerciseDB[currentExercises[swapExerciseIndex].id]?.name || currentExercises[swapExerciseIndex].id
                : ''}
            </Text>
          </Text>
          
          <ScrollView style={styles.alternativesList}>
            {swapAlternatives.map((altId) => {
              const altData = exerciseDB[altId] || { name: altId, muscles: '' };
              return (
                <TouchableOpacity
                  key={altId}
                  style={styles.alternativeItem}
                  onPress={() => handleSwapExercise(altId)}
                >
                  {altData.media && (
                    <Image 
                      source={altData.media} 
                      style={styles.alternativeThumbnail}
                      resizeMode="cover"
                    />
                  )}
                  <View style={styles.alternativeInfo}>
                    <Text style={styles.alternativeName}>{altData.name}</Text>
                    <Text style={styles.alternativeMuscle}>{altData.muscles}</Text>
                  </View>
                  <Text style={styles.alternativeArrow}>→</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </SafeAreaView>
      </Modal>
      
      {/* Exercise Info Modal */}
      <Modal
        visible={infoModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setInfoModalVisible(false)}
      >
        <SafeAreaView style={styles.infoModalContainer}>
          <View style={styles.infoModalHeader}>
            <TouchableOpacity 
              style={styles.infoModalClose}
              onPress={() => setInfoModalVisible(false)}
            >
              <Text style={styles.infoModalCloseText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.infoModalHeaderTitle}>Exercise Info</Text>
            <View style={{ width: 44 }} />
          </View>
          
          {infoExercise && (
            <ScrollView style={styles.infoModalContent} contentContainerStyle={styles.infoModalContentContainer}>
              {/* Large exercise image */}
              {infoExercise.media && (
                <View style={styles.infoImageContainer}>
                  <Image 
                    source={infoExercise.media}
                    style={styles.infoImage}
                    resizeMode="contain"
                  />
                </View>
              )}
              
              {/* Exercise name */}
              <Text style={styles.infoExerciseName}>{infoExercise.name}</Text>
              
              {/* Target muscles */}
              <Text style={styles.infoMuscles}>{infoExercise.muscles}</Text>
              
              {/* Form tips */}
              <View style={styles.infoTipsContainer}>
                <Text style={styles.infoTipsTitle}>Form Tips</Text>
                {infoExercise.cues && infoExercise.cues.map((cue, index) => (
                  <View key={index} style={styles.infoTipRow}>
                    <Text style={styles.infoTipBullet}>•</Text>
                    <Text style={styles.infoTipText}>{cue}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          )}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  // Date header styles
  dateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  dateHeaderText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  dateHeaderHint: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  // Date picker modal styles
  datePickerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  datePickerContainer: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 320,
  },
  datePickerTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  dateOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
  },
  dateOptionSelected: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
  },
  dateOptionText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  dateOptionTextSelected: {
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  dateOptionCheck: {
    fontSize: fontSize.base,
    color: colors.primary,
    fontWeight: fontWeight.bold,
  },
  datePickerCancel: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  datePickerCancelText: {
    fontSize: fontSize.base,
    color: colors.textTertiary,
  },
  progressSection: {
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  workoutType: {
    color: colors.primary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
  },
  progressText: {
    color: colors.textTertiary,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.elevated,
    borderRadius: radius.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.sm,
  },
  restScreen: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xxl,
  },
  restLabel: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
    marginBottom: spacing.sm,
    fontWeight: fontWeight.semibold,
    letterSpacing: 1,
  },
  restTimer: {
    fontSize: 56,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
    marginBottom: spacing.xxl,
  },
  skipButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  skipButtonText: {
    color: colors.textTertiary,
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
  },
  restHint: {
    fontSize: fontSize.sm,
    color: colors.textDisabled,
    marginTop: spacing.xxxl,
  },
  logScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  exerciseImageContainer: {
    width: 120,
    height: 120,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  exerciseImage: {
    width: '100%',
    height: '100%',
  },
  suggestionBadge: {
    flexDirection: 'row',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
    alignSelf: 'stretch',
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionLabel: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.semibold,
    color: colors.primary,
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  suggestionText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  suggestionReason: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  setNumber: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    letterSpacing: 1,
    marginBottom: spacing.sm,
    fontWeight: fontWeight.semibold,
  },
  exerciseName: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.sm,
    color: colors.textPrimary,
    letterSpacing: 0.3,
  },
  targetReps: {
    fontSize: fontSize.base,
    color: colors.textTertiary,
    marginBottom: spacing.xxxl,
  },
  inputs: {
    flexDirection: 'row',
    gap: spacing.lg,
    width: '100%',
    maxWidth: 280,
    marginBottom: spacing.xxl,
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    color: colors.textDisabled,
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.lg,
    fontSize: fontSize.xxxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  logButton: {
    width: '100%',
    maxWidth: 280,
    backgroundColor: '#fff',
    borderRadius: radius.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  logButtonDisabled: {
    backgroundColor: colors.elevated,
  },
  logButtonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: '#000',
  },
  logButtonTextDisabled: {
    color: colors.textDisabled,
  },
  cancelButton: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxl,
  },
  cancelText: {
    color: colors.textDisabled,
    fontSize: fontSize.base,
  },
  emptyLog: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyLogText: {
    color: colors.textTertiary,
    fontSize: fontSize.base,
  },
  // Compact log panel styles
  logPanel: {
    backgroundColor: colors.card,
    marginHorizontal: spacing.md,
    marginVertical: spacing.md,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logPanelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  logPanelImage: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
  },
  logPanelImagePlaceholder: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
  },
  logPanelInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  logPanelExercise: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  logPanelSet: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
    marginTop: 2,
  },
  logPanelClose: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logPanelCloseText: {
    fontSize: fontSize.lg,
    color: colors.textTertiary,
  },
  logPanelInputs: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  logPanelReps: {
    flex: 1,
  },
  logPanelInputLabel: {
    fontSize: fontSize.xs,
    color: colors.textDisabled,
    fontWeight: fontWeight.semibold,
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  // Unified input row for +/- buttons
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.elevated,
    borderRadius: radius.md,
    height: 48,
  },
  inputButton: {
    width: 44,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputButtonText: {
    fontSize: 24,
    fontWeight: fontWeight.bold,
    color: colors.textTertiary,
  },
  inputValue: {
    flex: 1,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  inputValueEditable: {
    flex: 1,
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    paddingVertical: 0,
  },
  logPanelWeight: {
    flex: 1,
  },
  logPanelButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logPanelButtonDisabled: {
    backgroundColor: colors.elevated,
  },
  logPanelButtonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: '#fff',
  },
  logPanelButtonTextDisabled: {
    color: colors.textDisabled,
  },
  exerciseList: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  // New cleaner exercise row styles
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.card,
  },
  exerciseRowComplete: {
    opacity: 0.45,
  },
  exerciseRowActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: radius.md,
    marginHorizontal: -spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomColor: 'transparent',
  },
  thumbnailWrapper: {
    position: 'relative',
    marginRight: spacing.md,
  },
  exerciseThumbnail: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
  },
  exerciseThumbnailFallback: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailFallbackText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textTertiary,
  },
  completedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(16, 185, 129, 0.9)',
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedCheck: {
    color: '#fff',
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
  },
  exerciseTextArea: {
    flex: 1,
    marginRight: spacing.sm,
  },
  exerciseRowName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  exerciseRowNameDone: {
    textDecorationLine: 'line-through',
    color: colors.textTertiary,
  },
  exerciseRowProgress: {
    fontSize: fontSize.sm,
    color: colors.textDisabled,
  },
  exerciseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionBtnInfo: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.elevated,
  },
  actionBtnInfoText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textTertiary,
  },
  actionBtnSwap: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.elevated,
  },
  actionBtnSwapText: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textTertiary,
  },
  bottomBar: {
    padding: spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? spacing.xxxl : spacing.lg,
    backgroundColor: '#09090b',
    borderTopWidth: 1,
    borderTopColor: colors.elevated,
    alignItems: 'center',
  },
  endButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xxl,
  },
  endText: {
    color: colors.danger,
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
  },
  // End Modal styles
  endModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
  },
  endModalContent: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.xxl,
    width: '100%',
    maxWidth: 320,
  },
  endModalTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  endModalMessage: {
    fontSize: fontSize.base,
    color: colors.textTertiary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  endModalButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  endModalButtonCancel: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  endModalButtonDanger: {
    backgroundColor: colors.danger,
  },
  endModalButtonText: {
    color: '#fff',
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
  },
  endModalButtonTextCancel: {
    color: colors.textTertiary,
    fontSize: fontSize.md,
    fontWeight: fontWeight.medium,
  },
  // Swap Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
  modalClose: {
    fontSize: 28,
    color: colors.textTertiary,
    padding: spacing.sm,
    lineHeight: 28,
  },
  modalSubtitle: {
    fontSize: fontSize.md,
    color: colors.textTertiary,
    paddingHorizontal: spacing.xxl,
    paddingVertical: spacing.lg,
  },
  modalExerciseName: {
    color: colors.textPrimary,
    fontWeight: fontWeight.semibold,
  },
  alternativesList: {
    flex: 1,
    paddingHorizontal: spacing.xxl,
  },
  alternativeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  alternativeThumbnail: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    backgroundColor: colors.elevated,
    marginRight: spacing.md,
  },
  alternativeInfo: {
    flex: 1,
  },
  alternativeName: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  alternativeMuscle: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  alternativeArrow: {
    fontSize: fontSize.xl,
    color: colors.primary,
    marginLeft: spacing.md,
  },
  // Info Modal styles
  infoModalContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  infoModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.card,
  },
  infoModalClose: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoModalCloseText: {
    fontSize: fontSize.xl,
    color: colors.textTertiary,
  },
  infoModalHeaderTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  infoModalContent: {
    flex: 1,
  },
  infoModalContentContainer: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  infoImageContainer: {
    width: 280,
    height: 280,
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    marginBottom: spacing.xxl,
    overflow: 'hidden',
  },
  infoImage: {
    width: '100%',
    height: '100%',
  },
  infoExerciseName: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  infoMuscles: {
    fontSize: fontSize.base,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  infoTipsContainer: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  infoTipsTitle: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  infoTipRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  infoTipBullet: {
    fontSize: fontSize.base,
    color: colors.primary,
    marginRight: spacing.md,
    width: 16,
  },
  infoTipText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});

export default ActiveWorkoutScreen;
