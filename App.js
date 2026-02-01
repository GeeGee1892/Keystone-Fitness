import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from './src/store';

// Onboarding screens
import {
  WelcomeScreen,
  NameScreen,
  StatsScreen,
  GoalScreen,
  TrainingDaysScreen,
  PlanReadyScreen,
} from './src/screens/Onboarding/OnboardingScreens';

// Main screens
import { HomeScreen } from './src/screens/Home/HomeScreen';
import { AnalyticsScreen } from './src/screens/Home/AnalyticsScreen';
import { CaloriesScreen } from './src/screens/Calories/CaloriesScreen';
import { ActiveWorkoutScreen } from './src/screens/Workout/ActiveWorkoutScreen';
import { WorkoutCompleteScreen } from './src/screens/Workout/WorkoutCompleteScreen';
import { CustomWorkoutBuilder } from './src/screens/Workout/CustomWorkoutBuilder';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Custom Tab Bar with professional icons
const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };
          
          // Icon mapping - Ionicons
          const iconMap = {
            HomeTab: { active: 'home', inactive: 'home-outline', label: 'Home' },
            CaloriesTab: { active: 'nutrition', inactive: 'nutrition-outline', label: 'Food' },
            AnalyticsTab: { active: 'bar-chart', inactive: 'bar-chart-outline', label: 'Stats' },
          };
          
          const config = iconMap[route.name] || { active: 'ellipse', inactive: 'ellipse-outline', label: 'Tab' };
          
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
              activeOpacity={0.7}
            >
              <Ionicons 
                name={isFocused ? config.active : config.inactive} 
                size={22} 
                color={isFocused ? '#10b981' : '#71717a'} 
              />
              <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                {config.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// Main tabs
function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="CaloriesTab" component={CaloriesScreen} />
      <Tab.Screen name="AnalyticsTab" component={AnalyticsScreen} />
    </Tab.Navigator>
  );
}

// Splash screen
const SplashScreen = () => (
  <View style={styles.splashContainer}>
    <Text style={styles.splashTitle}>MyGymProgram</Text>
    <Text style={styles.splashSlogan}>Every rep counts.</Text>
    <ActivityIndicator color="#10b981" style={styles.splashLoader} />
  </View>
);

export default function App() {
  const { loadData, isOnboarded } = useStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      await loadData();
      setTimeout(() => setIsLoading(false), 500);
    };
    init();
  }, []);

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <SplashScreen />
        <StatusBar style="light" />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!isOnboarded ? (
            <>
              <Stack.Screen name="Welcome" component={WelcomeScreen} />
              <Stack.Screen name="Name" component={NameScreen} />
              <Stack.Screen name="Stats" component={StatsScreen} />
              <Stack.Screen name="Goal" component={GoalScreen} />
              <Stack.Screen name="TrainingDays" component={TrainingDaysScreen} />
              <Stack.Screen name="PlanReady" component={PlanReadyScreen} />
            </>
          ) : (
            <>
              <Stack.Screen name="Main" component={MainTabs} />
              <Stack.Screen name="ActiveWorkout" component={ActiveWorkoutScreen} />
              <Stack.Screen name="WorkoutComplete" component={WorkoutCompleteScreen} />
              <Stack.Screen name="CustomWorkout" component={CustomWorkoutBuilder} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // Splash
  splashContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  splashSlogan: {
    fontSize: 16,
    color: '#71717a',
    marginBottom: 24,
  },
  splashLoader: {
    marginTop: 20,
  },
  
  // Tab Bar
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 34,
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: 'transparent',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#18181b',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#27272a',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 16,
  },
  tabItemActive: {
    backgroundColor: '#27272a',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: '#71717a',
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#10b981',
    fontWeight: '600',
  },
});
