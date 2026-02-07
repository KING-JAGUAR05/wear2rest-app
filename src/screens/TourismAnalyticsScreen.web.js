import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, Platform } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// ✅ Data Import
import { ALL_PLACES } from '../data/placeData';

const { width } = Dimensions.get('window');

// 🎨 Modern 3D Theme
const THEME = {
  bg: '#0a0e27',           // Deep Space Blue
  card: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  primary: '#00f5ff',      // Cyan Glow
  secondary: '#ff006e',    // Pink Accent
  text: '#ffffff',
  textDim: 'rgba(255, 255, 255, 0.6)',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ff006e'
};

export default function TourismAnalyticsScreen({ navigation }) {
  const [selectedPlace, setSelectedPlace] = useState(null); // Detail View ke liye
  const [liveData, setLiveData] = useState([]);

  // 📊 Generate Smart Data for Each Place with Heatmap Colors
  const getSmartData = (place) => {
    const liveVisitors = Math.floor(Math.random() * 500) + 50;
    const maxCapacity = 800;
    const crowdPercent = (liveVisitors / maxCapacity) * 100;
    
    let crowdStatus, color;
    if (crowdPercent < 30) {
      crowdStatus = 'Low';
      color = '#22c55e'; // Green - Quiet
    } else if (crowdPercent < 70) {
      crowdStatus = 'Medium';
      color = '#ffd60a'; // Yellow - Moderate
    } else {
      crowdStatus = 'High';
      color = '#ff006e'; // Red - Crowded
    }

    return {
      ...place,
      liveVisitors,
      crowdPercent: Math.round(crowdPercent),
      crowdStatus,
      color,
      graphData: [20, 45, 28, 80, 99, 43, 50],
      prediction: crowdPercent > 70 ? 'Peak hours - Consider visiting later' : 'Good time to visit',
      bestTime: '06:00 AM - 09:00 AM'
    };
  };

  // Live updates simulation
  useEffect(() => {
    setLiveData(ALL_PLACES.map(getSmartData));
    const interval = setInterval(() => {
      setLiveData(ALL_PLACES.map(getSmartData));
    }, 5000); // Fast updates for visual effect
    return () => clearInterval(interval);
  }, []);

  // 🔤 Inject Font Styles for Web Icons (Fixes 'Box with Cross' issue)
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const iconFontStyles = `
        @font-face {
          font-family: 'Ionicons';
          src: url(https://unpkg.com/ionicons@5.5.2/dist/ionicons/ionicons.ttf) format('truetype');
          font-display: swap;
        }
        @font-face {
          font-family: 'MaterialCommunityIcons';
          src: url(https://cdn.jsdelivr.net/npm/@mdi/font@6.5.95/fonts/materialdesignicons-webfont.ttf) format('truetype');
          font-display: swap;
        }
      `;

      const style = document.createElement('style');
      style.type = 'text/css';
      style.appendChild(document.createTextNode(iconFontStyles));
      document.head.appendChild(style);

      return () => {
        if (document.head.contains(style)) {
          document.head.removeChild(style);
        }
      };
    }
  }, []);

  // --- 2️⃣ RENDER: Detail View (Dashboard Style) ---
  const renderDetailView = () => {
    const data = getSmartData(selectedPlace);
    const statusColor = data.crowdStatus === 'High' ? THEME.danger : data.crowdStatus === 'Medium' ? THEME.warning : THEME.success;

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={{ height: 250 }}>
            <Image source={{ uri: data.image }} style={{ width: '100%', height: '100%' }} />
            <LinearGradient colors={['transparent', THEME.bg]} style={styles.imageOverlay} pointerEvents="none" />
            
            {/* Back Button */}
            <TouchableOpacity onPress={() => setSelectedPlace(null)} style={styles.backBtnAbsolute}>
                <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>

            {/* Title Overlay */}
            <View style={styles.titleOverlay} pointerEvents="none">
                <View style={[styles.badge, { backgroundColor: statusColor }]}>
                    <Text style={styles.badgeText}>{data.crowdStatus} Crowd</Text>
                </View>
                <Text style={styles.bigTitle}>{data.title}</Text>
                <Text style={{ color: '#cbd5e1' }}><Ionicons name="location" /> {data.type}</Text>
            </View>
        </View>

        <View style={{ padding: 20 }}>
            
            {/* About Section */}
            <View style={styles.sectionCard}>
                <Text style={styles.cardHeader}>About</Text>
                <Text style={{ color: THEME.textDim, lineHeight: 22 }}>{data.desc} A perfect destination for those seeking {data.type.toLowerCase()} vibes. Currently monitoring live footfall from satellites.</Text>
            </View>

            {/* 📊 Crowd Pattern Graph */}
            <View style={styles.sectionCard}>
                <Text style={styles.cardHeader}>Crowd Pattern (Today)</Text>
                <LineChart
                    data={{
                        labels: ["6am", "9am", "12pm", "3pm", "6pm", "9pm"],
                        datasets: [{ data: data.graphData }]
                    }}
                    width={Platform.OS === 'web' ? Math.min(width - 60, 600) : width - 60}
                    height={180}
                    yAxisInterval={1}
                    chartConfig={{
                        backgroundColor: THEME.card,
                        backgroundGradientFrom: THEME.card,
                        backgroundGradientTo: THEME.card,
                        decimalPlaces: 0,
                        color: (opacity = 1) => `rgba(56, 189, 248, ${opacity})`, // Cyan Blue Line
                        labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
                        style: { borderRadius: 16 },
                        propsForDots: { r: "4", strokeWidth: "2", stroke: "#38bdf8" }
                    }}
                    bezier
                    style={{ marginVertical: 8, borderRadius: 16 }}
                />
            </View>

            {/* Quick Info & Live Status Grid */}
            <View style={{ flexDirection: 'row', gap: 15 }}>
                {/* Live Status Box */}
                <View style={[styles.sectionCard, { flex: 1, alignItems: 'center', justifyContent: 'center' }]}>
                    <Text style={{ color: THEME.textDim, fontSize: 12 }}>Live Status</Text>
                    <Text style={{ fontSize: 32, fontWeight: 'bold', color: statusColor }}>{data.liveVisitors}</Text>
                    <Text style={{ color: '#FFF', fontSize: 10 }}>Current Visitors</Text>
                </View>

                {/* Quick Info Box */}
                <View style={[styles.sectionCard, { flex: 1 }]}>
                    <View style={styles.infoRow}>
                        <Ionicons name="time-outline" size={16} color={THEME.primary} />
                        <Text style={styles.infoText}> Open: 24 Hours</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="wallet-outline" size={16} color={THEME.primary} />
                        <Text style={styles.infoText}> ₹{data.price}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="sunny-outline" size={16} color={THEME.primary} />
                        <Text style={styles.infoText}> Best: Morning</Text>
                    </View>
                </View>
            </View>

            {/* Prediction Box */}
            <LinearGradient colors={['#1e293b', '#0f172a']} style={styles.predictionBox}>
                <MaterialCommunityIcons name="crystal-ball" size={24} color="#a855f7" />
                <View style={{ marginLeft: 15 }}>
                    <Text style={{ color: '#FFF', fontWeight: 'bold' }}>AI Prediction</Text>
                    <Text style={{ color: '#cbd5e1', fontSize: 12 }}>{data.prediction}</Text>
                </View>
            </LinearGradient>

            <View style={{height: 50}} />
        </View>
      </ScrollView>
    );
  };

  // --- 3️⃣ RENDER: Main List View (Home Style) ---
  if (selectedPlace) return renderDetailView();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
           <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bharat Darshan 🇮🇳</Text>
        <TouchableOpacity style={styles.iconBtn}>
           <Ionicons name="filter" size={20} color={THEME.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 50 }} showsVerticalScrollIndicator={false}>
        
        {/* 🗺️ Live Heatmap Section - VISUAL SIMULATION (WEB SAFE) */}
        <View style={styles.mapContainer}>
             <View style={styles.webMapPlaceholder}>
                {/* Google Map Background */}
                {React.createElement('iframe', {
                    src: "https://maps.google.com/maps?ll=23.5,80.5&z=5&output=embed&t=m&hl=en", // Fixed Center
                    style: { width: '100%', height: '100%', border: 0, opacity: 0.6, filter: 'invert(90%) hue-rotate(180deg)' }, 
                    title: "Google Map Heatmap"
                })}

                <View style={[styles.mapGrid, { position: 'absolute', top: 0, left: 0 }]}>
                  {/* Heatmap Zones - Real Coordinates */}
                  {(liveData.length > 0 ? liveData : ALL_PLACES.map(getSmartData)).map((place, index) => {
                    if (!place.coordinates) return null; // Skip if no coords

                    const latRaw = place.coordinates.latitude;
                    const lngRaw = place.coordinates.longitude;
                    
                    // 🎯 Calibrated Projection for Fixed Center (23.5, 80.5) at z=5
                    // Visible Lat Range approx: 38N (Top) to 9N (Bottom) -> Delta 29
                    // Visible Lng Range approx: 66E (Left) to 95E (Right) -> Delta 29
                    
                    const top = ((38 - latRaw) / 29) * 100; 
                    const left = ((lngRaw - 66) / 29) * 100;

                    // Clamp to view
                    if (top < -20 || top > 120 || left < -20 || left > 120) return null;

                    return (
                      <View key={place.id} style={[styles.heatZone, { top: `${top}%`, left: `${left}%` }]}>
                        <View style={[styles.heatCircle, styles.heatOuter, { backgroundColor: `${place.color}15`, borderColor: `${place.color}30` }]} />
                        <View style={[styles.heatCircle, styles.heatMiddle, { backgroundColor: `${place.color}30` }]} />
                        <View style={[styles.heatCircle, styles.heatInner, { backgroundColor: `${place.color}60` }]} />
                        
                        <TouchableOpacity 
                          onPress={() => setSelectedPlace(place)}
                          style={[styles.heatMarker, { backgroundColor: place.color }]}
                          activeOpacity={0.8}
                        >
                          <Ionicons name="location" size={12} color="#000" />
                          <Text style={styles.markerText}>{place.liveVisitors}</Text>
                        </TouchableOpacity>
                      </View>
                    );
                  })}
                </View>
             </View>

             <View style={styles.mapOverlayText} pointerEvents="none">
                <Text style={{color:'#FFF', fontWeight:'bold', fontSize: 16}}>🔴 Live Crowd Heatmap</Text>
                <Text style={{color: THEME.textDim, fontSize: 10}}>Real-time visualization • Auto-updates</Text>
             </View>
             
             {/* Legend */}
             <View style={styles.legendBox} pointerEvents="none">
               <Text style={styles.legendTitle}>Crowd Level</Text>
               <View style={styles.legendItem}>
                 <View style={[styles.legendDot, { backgroundColor: '#22c55e' }]} />
                 <Text style={styles.legendLabel}>Quiet</Text>
               </View>
               <View style={styles.legendItem}>
                 <View style={[styles.legendDot, { backgroundColor: '#ffd60a' }]} />
                 <Text style={styles.legendLabel}>Moderate</Text>
               </View>
               <View style={styles.legendItem}>
                 <View style={[styles.legendDot, { backgroundColor: '#ff006e' }]} />
                 <Text style={styles.legendLabel}>Crowded</Text>
               </View>
             </View>
        </View>

        {/* 📋 Places List */}
        <View style={{ padding: 20 }}>
            <Text style={styles.sectionTitle}>Sacred & Scenic Destinations</Text>
            <Text style={{ color: THEME.textDim, marginBottom: 20 }}>Explore top-rated places with live stats</Text>

            {ALL_PLACES.map((place) => {
                const smart = getSmartData(place);
                return (
                    <TouchableOpacity 
                        key={place.id} 
                        style={styles.placeCard}
                        onPress={() => setSelectedPlace(place)}
                        activeOpacity={0.9}
                    >
                        <Image source={{ uri: place.image }} style={styles.cardImg} />
                        
                        {/* ✅ Fix: Added pointerEvents="none" so touches pass through to Card */}
                        <View style={styles.cardOverlay} pointerEvents="none" />
                        
                        {/* Status Badge */}
                        <View style={[styles.cardBadge, { backgroundColor: smart.crowdStatus === 'High' ? THEME.danger : THEME.warning }]}>
                            <Text style={{ color: '#000', fontSize: 10, fontWeight: 'bold' }}>● {smart.crowdStatus}</Text>
                        </View>

                        {/* Content */}
                        <View style={styles.cardContent} pointerEvents="none">
                            <Text style={styles.cardTitle}>{place.title}</Text>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Ionicons name="location-outline" color="#cbd5e1" size={12} />
                                <Text style={{ color: '#cbd5e1', fontSize: 12 }}> {place.type}</Text>
                            </View>
                            
                            <View style={styles.cardFooter}>
                                <Text style={{color: THEME.primary, fontWeight: 'bold'}}>₹{place.price}</Text>
                                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                    <Ionicons name="people" color="#FFF" size={14} />
                                    <Text style={{color:'#FFF', fontSize: 12}}> {smart.liveVisitors}</Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
      </ScrollView>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#FFF' },
  iconBtn: { padding: 8, backgroundColor: THEME.card, borderRadius: 8 },
  
  // Map Section
  mapContainer: { 
    height: 350, margin: 20, borderRadius: 24, overflow: 'hidden', 
    borderWidth: 1, borderColor: THEME.cardBorder, backgroundColor: '#1a1f3a', position: 'relative',
  },
  webMapPlaceholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  mapGrid: { width: '100%', height: '100%', position: 'relative' },
  
  // Heatmap Zones
  heatZone: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  heatCircle: { position: 'absolute', borderRadius: 1000 },
  heatOuter: { width: 120, height: 120, borderWidth: 1 },
  heatMiddle: { width: 80, height: 80 },
  heatInner: { width: 50, height: 50 },
  heatMarker: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    minWidth: 55, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5, zIndex: 10,
    cursor: 'pointer' // Web Cursor
  },
  markerText: { fontSize: 10, fontWeight: 'bold', color: '#000', marginTop: 2 },
  
  mapOverlayText: { 
    position: 'absolute', top: 20, left: 20, backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 12, borderRadius: 12, borderWidth: 1, borderColor: THEME.cardBorder,
  },
  
  // Legend
  legendBox: {
    position: 'absolute', bottom: 20, right: 20, backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 12, borderRadius: 12, borderWidth: 1, borderColor: THEME.cardBorder, minWidth: 120,
  },
  legendTitle: { fontSize: 11, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendLabel: { fontSize: 10, color: THEME.textDim },

  // List Section
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#f97316' },
  placeCard: { height: 200, marginBottom: 20, borderRadius: 16, overflow: 'hidden', backgroundColor: THEME.card, cursor: 'pointer' },
  cardImg: { width: '100%', height: '100%' },
  cardOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  cardBadge: { position: 'absolute', top: 15, right: 15, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  cardContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 15, backgroundColor: 'rgba(0,0,0,0.7)' },
  cardTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },

  // Detail View Styles
  imageOverlay: { position: 'absolute', bottom: 0, width: '100%', height: 100 },
  backBtnAbsolute: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 20, zIndex: 50, cursor: 'pointer' },
  titleOverlay: { position: 'absolute', bottom: 20, left: 20 },
  bigTitle: { fontSize: 32, fontWeight: 'bold', color: '#FFF' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 10 },
  badgeText: { color: '#000', fontWeight: 'bold', fontSize: 12 },

  sectionCard: { backgroundColor: THEME.card, borderRadius: 16, padding: 20, marginBottom: 15, borderWidth: 1, borderColor: '#334155' },
  cardHeader: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  infoText: { color: '#FFF', marginLeft: 8 },
  
  predictionBox: { flexDirection: 'row', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#a855f7' }
});