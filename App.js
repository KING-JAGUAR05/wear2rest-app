import 'react-native-gesture-handler';
import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import VoiceAssistant from './src/components/VoiceAssistant'; // ✅ Import Global Agent

// --- Screens Imports ---
import AuthScreen from './src/screens/AuthScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import PackingScreen from './src/screens/PackingScreen';
import TripPlanningScreen from './src/screens/TripPlanningScreen';
import MonitoringDashboardScreen from './src/screens/MonitoringDashboardScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import EnhancedMonitoringScreen from './src/screens/EnhancedMonitoringScreen';
import TourismAnalyticsScreen from './src/screens/TourismAnalyticsScreen';
import CheckInScreen from './src/screens/CheckInScreen';
import WeatherMonitorScreen from './src/screens/WeatherMonitorScreen';
import SafetyScreen from './src/screens/SafetyScreen';
import SurvivalScreen from './src/screens/SurvivalScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#000" />
        
        {/* Wrapper to allow Overlay */}
        <View style={{ flex: 1 }}>
            <Stack.Navigator
              initialRouteName="Auth"
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                contentStyle: { backgroundColor: '#0f172a' }
              }}
            >
              {/* --- Authentication --- */}
              <Stack.Screen name="Auth" component={AuthScreen} />

              {/* --- Main Dashboard --- */}
              <Stack.Screen name="Home" component={DashboardScreen} />

              {/* --- Features --- */}
              <Stack.Screen name="TripPlanning" component={TripPlanningScreen} />
              <Stack.Screen name="Packing" component={PackingScreen} />
              <Stack.Screen name="WeatherMonitor" component={WeatherMonitorScreen} />

              {/* --- Health & Monitoring --- */}
              <Stack.Screen name="MonitoringDashboard" component={MonitoringDashboardScreen} />
              <Stack.Screen name="EnhancedMonitoring" component={EnhancedMonitoringScreen} />

              {/* --- 🆕 NEW: Intelligence & Analytics --- */}
              <Stack.Screen name="TourismAnalytics" component={TourismAnalyticsScreen} />
              <Stack.Screen name="CheckIn" component={CheckInScreen} />
              <Stack.Screen name="Safety" component={SafetyScreen} />
              <Stack.Screen name="Survival" component={SurvivalScreen} />

              {/* --- User Profile --- */}
              <Stack.Screen name="Profile" component={ProfileScreen} />

            </Stack.Navigator>

            {/* ✅ GLOBAL VOICE AGENT (Floats on all screens) */}
            <VoiceAssistant />
        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

App.displayName = 'App';

export default App;