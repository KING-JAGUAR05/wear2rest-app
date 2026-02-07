import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Animated } from 'react-native';
import MapView, { Marker, Circle, PROVIDER_GOOGLE } from 'react-native-maps';
import { LineChart } from 'react-native-chart-kit';
import { MaterialIcons, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ALL_PLACES } from '../data/placeData';

const { width, height } = Dimensions.get('window');

const THEME = {
  bg: '#0a0e27',
  bgGradient: ['#0a0e27', '#1a1f3a'],
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  primary: '#00f5ff',
  secondary: '#ff006e',
  accent: '#8338ec',
  gold: '#ffd60a',
  text: '#ffffff',
  textDim: 'rgba(255, 255, 255, 0.6)',
};

// Live crowd data generator (simulates real-time API)
const getLiveCrowdData = () => {
  return ALL_PLACES.map((place, index) => {
    const liveVisitors = Math.floor(Math.random() * 500) + 50;
    const maxCapacity = 800;
    const crowdPercent = (liveVisitors / maxCapacity) * 100;
    
    let crowdLevel, color, status;
    if (crowdPercent < 30) {
      crowdLevel = 'Low';
      color = '#22c55e'; // Green
      status = '🟢 Quiet';
    } else if (crowdPercent < 70) {
      crowdLevel = 'Medium';
      color = '#ffd60a'; // Yellow/Gold
      status = '🟡 Moderate';
    } else {
      crowdLevel = 'High';
      color = '#ff006e'; // Red
      status = '🔴 Crowded';
    }

    return {
      ...place,
      liveVisitors,
      crowdPercent,
      crowdLevel,
      color,
      status,
      coords: getCoordinates(place.id),
      graphData: Array.from({ length: 7 }, () => Math.floor(Math.random() * 100)),
      prediction: crowdPercent > 70 ? 'Peak hours - Consider visiting later' : 'Good time to visit',
      bestTime: '06:00 AM - 09:00 AM',
    };
  });
};

// Get coordinates for each place
const getCoordinates = (id) => {
  const coords = {
    '1': { latitude: 32.2432, longitude: 77.1892 }, // Manali
    '2': { latitude: 30.0869, longitude: 78.2676 }, // Rishikesh
    '3': { latitude: 15.2993, longitude: 74.1240 }, // Goa
    '4': { latitude: 34.1526, longitude: 77.5770 }, // Leh
    '5': { latitude: 27.1751, longitude: 78.0421 }, // Agra
  };
  return coords[id] || { latitude: 28.6139, longitude: 77.2090 };
};

// Dark map style
const mapDarkStyle = [
  { elementType: "geometry", stylers: [{ color: "#0a0e27" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#00f5ff" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0a0e27" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#1a1f3a" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#00a5b5" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#1a1f3a" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e2538" }] },
];

export default function TourismAnalyticsScreen({ navigation }) {
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [crowdData, setCrowdData] = useState([]);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'detail'
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Initial load
    setCrowdData(getLiveCrowdData());
    
    // Simulate live updates every 10 seconds
    const interval = setInterval(() => {
      setCrowdData(getLiveCrowdData());
    }, 10000);

    // Animations
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.2, duration: 1000, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true })
        ])
      )
    ]).start();

    return () => clearInterval(interval);
  }, []);

  const renderDetailView = () => {
    if (!selectedPlace) return null;

    return (
      <View style={styles.container}>
        <LinearGradient colors={THEME.bgGradient} style={StyleSheet.absoluteFill} />
        
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Back Button */}
          <TouchableOpacity 
            onPress={() => { setSelectedPlace(null); setViewMode('map'); }} 
            style={styles.backBtn}
          >
            <Ionicons name="arrow-back" size={24} color={THEME.primary} />
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.detailHeader}>
            <View style={[styles.statusBadge, { backgroundColor: selectedPlace.color }]}>
              <Text style={styles.statusText}>{selectedPlace.status}</Text>
            </View>
            <Text style={styles.detailTitle}>{selectedPlace.title}</Text>
            <Text style={styles.detailType}>{selectedPlace.type}</Text>
          </View>

          <View style={{ padding: 20 }}>
            {/* Live Stats */}
            <LinearGradient colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']} style={styles.statsCard}>
              <View style={styles. statsRow}>
                <View style={styles.statItem}>
                  <Ionicons name="people" size={24} color={selectedPlace.color} />
                  <Text style={styles.statValue}>{selectedPlace.liveVisitors}</Text>
                  <Text style={styles.statLabel}>Live Visitors</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <MaterialCommunityIcons name="percent" size={24} color={THEME.gold} />
                  <Text style={styles.statValue}>{Math.round(selectedPlace.crowdPercent)}%</Text>
                  <Text style={styles.statLabel}>Capacity</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Ionicons name="time" size={24} color={THEME.primary} />
                  <Text style={styles.statValue}>Live</Text>
                  <Text style={styles.statLabel}>Real-time</Text>
                </View>
              </View>
            </LinearGradient>

            {/* Crowd Pattern Graph */}
            <LinearGradient colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']} style={styles.sectionCard}>
              <Text style={styles.cardHeader}>Crowd Pattern (Today)</Text>
              <LineChart
                data={{
                  labels: ["6am", "9am", "12pm", "3pm", "6pm", "9pm"],
                  datasets: [{ data: selectedPlace.graphData }]
                }}
                width={width - 60}
                height={180}
                yAxisInterval={1}
                chartConfig={{
                  backgroundColor: THEME.bg,
                  backgroundGradientFrom: THEME.bg,
                  backgroundGradientTo: THEME.bg,
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(0, 245, 255, ${opacity})`,
                  labelColor: (opacity = 1) => THEME.textDim,
                  propsForDots: { r: "4", strokeWidth: "2", stroke: THEME.primary }
                }}
                bezier
                style={{ marginVertical: 8, borderRadius: 16 }}
              />
            </LinearGradient>

            {/* AI Prediction */}
            <LinearGradient 
              colors={['rgba(131, 56, 236, 0.15)', 'rgba(255, 0, 110, 0.15)']} 
              style={styles.predictionBox}
            >
              <MaterialCommunityIcons name="robot" size={32} color={THEME.accent} />
              <View style={{ marginLeft: 15, flex: 1 }}>
                <Text style={styles.predictionTitle}>AI Prediction</Text>
                <Text style={styles.predictionText}>{selectedPlace.prediction}</Text>
                <Text style={styles.bestTime}>Best time: {selectedPlace.bestTime}</Text>
              </View>
            </LinearGradient>

            {/* About */}
            <LinearGradient colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']} style={styles.sectionCard}>
              <Text style={styles.cardHeader}>About</Text>
              <Text style={styles.aboutText}>{selectedPlace.desc}</Text>
              <View style={styles.infoRow}>
                <Ionicons name="cash-outline" size={16} color={THEME.gold} />
                <Text style={styles.infoText}>₹{selectedPlace.price}/person</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="star" size={16} color={THEME.gold} />
                <Text style={styles.infoText}>{selectedPlace.rating} Rating</Text>
              </View>
            </LinearGradient>
          </View>
        </ScrollView>
      </View>
    );
  };

  if (viewMode === 'detail' && selectedPlace) {
    return renderDetailView();
  }

  return (
    <View style={styles.container}>
      {/* Animated Background */}
      <LinearGradient colors={THEME.bgGradient} style={StyleSheet.absoluteFill} />

      {/* Floating Orbs */}
      <View style={styles.orb1} />
      <View style={styles.orb2} />

      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
            <Ionicons name="arrow-back" size={24} color={THEME.primary} />
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Animated.View style={[styles.liveIndicator, { transform: [{ scale: pulseAnim }] }]}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>LIVE CROWD MAP</Text>
            </Animated.View>
          </View>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="refresh" size={20} color={THEME.primary} />
          </TouchableOpacity>
        </View>

        {/* Live Heatmap */}
        <View style={styles.mapContainer}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            initialRegion={{
              latitude: 28.6139,
              longitude: 78.9629,
              latitudeDelta: 20,
              longitudeDelta: 20,
            }}
            customMapStyle={mapDarkStyle}
          >
            {crowdData.map((place) => (
              <React.Fragment key={place.id}>
                {/* Heatmap Circles */}
                <Circle
                  center={place.coords}
                  radius={80000}
                  fillColor={`${place.color}40`} // 25% opacity
                  strokeColor={place.color}
                  strokeWidth={2}
                />
                <Circle
                  center={place.coords}
                  radius={50000}
                  fillColor={`${place.color}60`} // 37% opacity
                  strokeColor="transparent"
                />
                <Circle
                  center={place.coords}
                  radius={25000}
                  fillColor={`${place.color}80`} // 50% opacity
                  strokeColor="transparent"
                />
                
                {/* Markers */}
                <Marker
                  coordinate={place.coords}
                  onPress={() => {
                    setSelectedPlace(place);
                    setViewMode('detail');
                  }}
                >
                  <View style={[styles.markerContainer, { backgroundColor: place.color }]}>
                    <Ionicons name="location" size={20} color="#000" />
                    <Text style={styles.markerCount}>{place.liveVisitors}</Text>
                  </View>
                </Marker>
              </React.Fragment>
            ))}
          </MapView>

          {/* Legend Overlay */}
          <LinearGradient
            colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']}
            style={styles.legendCard}
          >
            <Text style={styles.legendTitle}>Crowd Level</Text>
            <View style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: '#22c55e' }]} />
              <Text style={styles.legendText}>Quiet (0-30%)</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: '#ffd60a' }]} />
              <Text style={styles.legendText}>Moderate (30-70%)</Text>
            </View>
            <View style={styles.legendRow}>
              <View style={[styles.legendDot, { backgroundColor: '#ff006e' }]} />
              <Text style={styles.legendText}>Crowded (70-100%)</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Bottom List */}
        <View style={styles.bottomSheet}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Live Destinations ({crowdData.length})</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cardScroll}>
            {crowdData.map((place) => (
              <TouchableOpacity
                key={place.id}
                onPress={() => { setSelectedPlace(place); setViewMode('detail'); }}
                style={styles.placeCard}
              >
                <LinearGradient
                  colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']}
                  style={styles.placeCardGradient}
                >
                  <View style={[styles.crowdBadge, { backgroundColor: place.color }]}>
                    <Text style={styles.crowdBadgeText}>{place.crowdLevel}</Text>
                  </View>
                  
                  <Text style={styles.placeName}>{place.title}</Text>
                  <Text style={styles.placeType}>{place.type}</Text>
                  
                  <View style={styles.placeStats}>
                    <View style={styles.placeStat}>
                      <Ionicons name="people" size={14} color={place.color} />
                      <Text style={[styles.placeStatText, { color: place.color }]}>
                        {place.liveVisitors}
                      </Text>
                    </View>
                    <View style={styles.placeStat}>
                      <Ionicons name="star" size={14} color={THEME.gold} />
                      <Text style={styles.placeStatText}>{place.rating}</Text>
                    </View>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  
  // Orbs
  orb1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.04)',
    top: -80,
    right: -100,
  },
  orb2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 0, 110, 0.03)',
    bottom: 200,
    left: -70,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    zIndex: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 245, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 255, 0.2)',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 0, 110, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: THEME.secondary,
  },
  liveText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: THEME.secondary,
    letterSpacing: 0.5,
  },

  // Map
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  markerContainer: {
    padding: 8,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  markerCount: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 2,
  },

  // Legend
  legendCard: {
    position: 'absolute',
    top: 20,
    right: 20,
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
    minWidth: 160,
  },
  legendTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 11,
    color: THEME.textDim,
  },

  // Bottom Sheet
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: THEME.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 15,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderColor: THEME.cardBorder,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: THEME.textDim,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 15,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  cardScroll: {
    paddingLeft: 20,
  },
  placeCard: {
    width: 180,
    marginRight: 15,
    borderRadius: 16,
    overflow: 'hidden',
  },
  placeCardGradient: {
    padding: 15,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
    borderRadius: 16,
  },
  crowdBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 10,
  },
  crowdBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  placeName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  placeType: {
    fontSize: 11,
    color: THEME.textDim,
    marginBottom: 12,
  },
  placeStats: {
    flexDirection: 'row',
    gap: 15,
  },
  placeStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  placeStatText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },

  // Detail View
  backBtn: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 245, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 255, 0.3)',
  },
  detailHeader: {
    padding: 20,
    paddingTop: 120,
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 15,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
  },
  detailTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  detailType: {
    fontSize: 14,
    color: THEME.textDim,
  },
  statsCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 10,
    color: THEME.textDim,
  },
  statDivider: {
    width: 1,
    backgroundColor: THEME.cardBorder,
  },
  sectionCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  predictionBox: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(131, 56, 236, 0.3)',
  },
  predictionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  predictionText: {
    fontSize: 13,
    color: THEME.textDim,
    marginBottom: 5,
  },
  bestTime: {
    fontSize: 11,
    color: THEME.primary,
    fontWeight: '600',
  },
  aboutText: {
    fontSize: 13,
    color: THEME.textDim,
    lineHeight: 20,
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#fff',
  },
});