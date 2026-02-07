import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView,
  Dimensions, Modal, Alert, Platform, StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ✅ Real Map Import (Web pe crash na ho isliye conditional)
let MapNavigation = null;
if (Platform.OS !== 'web') {
  try {
    MapNavigation = require('../components/MapNavigation').default;
  } catch (e) {
    console.log("Map component not found");
  }
}

// ✅ Maths Formula: Distance Calculation
const haversineDistance = (coords1, coords2) => {
  const toRad = (x) => (x * Math.PI) / 180;
  const R = 6371; // Earth radius in km
  const dLat = toRad(coords2.latitude - coords1.latitude);
  const dLon = toRad(coords2.longitude - coords1.longitude);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(coords1.latitude)) * Math.cos(toRad(coords2.latitude)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in KM
};

export default function EnhancedMonitoringScreen({ route, navigation }) {
  const { place } = route.params || { place: { name: 'Unknown Location' } };

  // Real State Variables
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [tripStats, setTripStats] = useState({
    distance: 0.0,
    speed: 0,
    duration: 0,
    elevation: 0,
  });

  const locationSubscription = useRef(null);
  const startTime = useRef(null);

  // Default Destination
  const destinationCoords = { latitude: 32.2396, longitude: 77.1887 };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'GPS permission is needed for tracking.');
        return;
      }
      let loc = await Location.getCurrentPositionAsync({});
      setCurrentLocation(loc.coords);
    })();

    loadTripData();
    return () => stopTracking();
  }, []);

  // ✅ Real Tracking Logic
  const startTracking = async () => {
    setIsTracking(true);
    startTime.current = Date.now();
    Alert.alert('Started', 'GPS Tracking Active. Walk/Move to see changes.');

    locationSubscription.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 2000,
        distanceInterval: 5,
      },
      (newLoc) => {
        const { latitude, longitude, speed, altitude } = newLoc.coords;
        const newCoords = { latitude, longitude };

        setCurrentLocation(newCoords);
        setRouteCoordinates(prev => [...prev, newCoords]);

        setTripStats(prev => {
          let newDist = prev.distance;
          if (routeCoordinates.length > 0) {
            const lastPoint = routeCoordinates[routeCoordinates.length - 1];
            const distAdded = haversineDistance(lastPoint, newCoords);
            newDist += distAdded;
          }
          const realSpeed = speed ? (speed * 3.6).toFixed(1) : 0;
          const durationMin = startTime.current ? Math.floor((Date.now() - startTime.current) / 60000) : prev.duration;

          return {
            distance: parseFloat(newDist.toFixed(2)),
            speed: realSpeed,
            duration: durationMin,
            elevation: altitude ? altitude.toFixed(0) : prev.elevation
          };
        });
      }
    );
  };

  const stopTracking = async () => {
    if (locationSubscription.current) {
      locationSubscription.current.remove();
    }
    setIsTracking(false);
    await AsyncStorage.setItem('last_trip', JSON.stringify(tripStats));
    Alert.alert('Stopped', `Trip Saved! Distance covered: ${tripStats.distance} km`);
  };

  const loadTripData = async () => {
    const saved = await AsyncStorage.getItem('last_trip');
    if (saved) setTripStats(JSON.parse(saved));
  };

  // UI Component: Stat Card (Themed)
  const StatCard = ({ icon, title, value, unit, color, iconLib = 'MaterialIcons' }) => {
    const IconComponent = iconLib === 'FontAwesome5' ? FontAwesome5 : MaterialIcons;
    return (
      <View style={[styles.statCard, { borderColor: color }]}>
        <LinearGradient colors={['rgba(6, 78, 59, 0.6)', 'rgba(2, 44, 34, 0.8)']} style={styles.statGradient}>
          <View style={[styles.iconCircle, { backgroundColor: color }]}>
            <IconComponent name={icon} size={20} color="#022c22" />
          </View>
          <Text style={styles.statTitle}>{title}</Text>
          <View style={styles.statValueRow}>
            <Text style={[styles.statValue, { color: color }]}>{value}</Text>
            <Text style={styles.statUnit}>{unit}</Text>
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#022c22" />
      {/* Background Gradient */}
      <LinearGradient colors={['#022c22', '#064e3b']} style={StyleSheet.absoluteFill} />

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Header - Jungle Green Gradient */}
        <LinearGradient colors={['#064e3b', '#065f46', '#14532d']} style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <MaterialIcons name="arrow-back" size={24} color="#bef264" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>REAL-TIME MONITOR 📡</Text>
            <MaterialIcons name="gps-fixed" size={24} color={isTracking ? "#bef264" : "#6ee7b7"} />
          </View>

          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <FontAwesome5 name="hiking" size={24} color="#022c22" />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>Live Tracking</Text>
              <Text style={styles.userBadge}>
                {isTracking ? "Signal Strength: Excellent 🟢" : "Ready to start expedition..."}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Real Map Component */}
        {Platform.OS !== 'web' && MapNavigation ? (
          <MapNavigation currentLocation={currentLocation} destinationCoords={destinationCoords} />
        ) : (
          <View style={styles.webMapPlaceholder}>
            <MaterialIcons name="map" size={40} color="#bef264" style={{ marginBottom: 10 }} />
            <Text style={{ color: '#86efac', fontWeight: 'bold' }}>Jungle Map View</Text>
            <Text style={{ color: '#6ee7b7', fontSize: 10 }}>Only available on Native App</Text>
          </View>
        )}

        {/* Stats Grid (Themed Colors) */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>LIVE METRICS</Text>
          <View style={styles.statsGrid}>
            <StatCard icon="map" title="Distance" value={tripStats.distance} unit="km" color="#bef264" />
            <StatCard icon="speed" title="Speed" value={tripStats.speed} unit="km/h" color="#f59e0b" />
            <StatCard icon="timer" title="Duration" value={tripStats.duration} unit="min" color="#6ee7b7" />
            <StatCard icon="terrain" title="Elevation" value={tripStats.elevation} unit="m" color="#34d399" />
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controlContainer}>
          <TouchableOpacity onPress={isTracking ? stopTracking : startTracking} style={styles.trackingButton}>
            <LinearGradient
              colors={isTracking ? ['#ef4444', '#b91c1c'] : ['#bef264', '#65a30d']}
              style={styles.trackingGradient}
            >
              <MaterialIcons name={isTracking ? 'stop' : 'play-arrow'} size={32} color={isTracking ? "white" : "#022c22"} />
              <Text style={[styles.trackingText, { color: isTracking ? "white" : "#022c22" }]}>
                {isTracking ? 'STOP TRACKING' : 'START EXPEDITION'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#022c22' },
  scrollContent: { paddingBottom: 30 },

  header: { padding: 20, paddingBottom: 30, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  backBtn: { padding: 8, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 10 },
  headerTitle: { color: '#FFF', fontSize: 16, fontWeight: '900', letterSpacing: 1 },

  profileSection: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#bef264', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#022c22' },
  userInfo: { marginLeft: 15 },
  userName: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  userBadge: { fontSize: 12, color: '#86efac', fontWeight: '600' },

  statsContainer: { padding: 20 },
  sectionTitle: { fontSize: 14, fontWeight: '900', color: '#FFF', marginBottom: 15, letterSpacing: 1 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: { width: '48%', marginBottom: 15, borderRadius: 16, overflow: 'hidden', borderWidth: 1 },
  statGradient: { padding: 15, alignItems: 'center' },

  iconCircle: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statTitle: { fontSize: 12, color: '#ecfdf5', textTransform: 'uppercase', marginBottom: 4 },
  statValueRow: { flexDirection: 'row', alignItems: 'baseline' },
  statValue: { fontSize: 22, fontWeight: 'bold' },
  statUnit: { fontSize: 10, color: '#ccc', marginLeft: 2 },

  controlContainer: { padding: 20 },
  trackingButton: { borderRadius: 16, overflow: 'hidden', elevation: 5, shadowColor: '#bef264', shadowOpacity: 0.3 },
  trackingGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, gap: 10 },
  trackingText: { fontSize: 16, fontWeight: '900', letterSpacing: 1 },

  webMapPlaceholder: { height: 200, margin: 20, backgroundColor: 'rgba(6, 78, 59, 0.4)', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#bef264', borderStyle: 'dashed' }
});