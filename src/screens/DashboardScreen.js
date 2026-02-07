import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { Image } from 'react-native';
import { ALL_PLACES } from '../data/placeData';

const { width } = Dimensions.get('window');

const THEME = {
  bg: '#0a0e27',
  card: 'rgba(255, 255, 255, 0.05)',
  primary: '#00f5ff',
  secondary: '#ff006e',
  accent: '#8338ec',
  gold: '#ffd60a',
  text: '#ffffff',
  danger: '#ff0055',
  success: '#00e676',
};

const DashboardScreen = ({ navigation }) => {
  
  // Quick Animation Mockup (Can trigger on focus)
  // ...

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.bg} />
      <LinearGradient colors={[THEME.bg, '#1a1f3a']} style={StyleSheet.absoluteFill} />

      {/* --- HEADER --- */}
      <View style={styles.header}>
        <View>
           <Text style={styles.greeting}>Command Center</Text>
           <Text style={styles.appName}>Wear2Rest AI</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.profileBtn}>
            <Ionicons name="person-circle" size={40} color={THEME.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* --- STATS ROW (Bento Grid Top) --- */}
        <View style={styles.statsRow}>
            {/* Safety Score Widget */}
            <View style={[styles.statCard, { flex: 2 }]}>
                <LinearGradient colors={['rgba(0, 245, 255, 0.1)', 'rgba(0, 245, 255, 0.02)']} style={styles.cardGradient}>
                    <View style={styles.statHeader}>
                        <MaterialCommunityIcons name="shield-check" size={20} color={THEME.primary} />
                        <Text style={styles.statLabel}>Safety Score</Text>
                    </View>
                    <Text style={styles.statValue}>98%</Text>
                    <Text style={styles.statSub}>Your current zone is safe</Text>
                    <View style={styles.statGraphLine} /> 
                </LinearGradient>
            </View>

            {/* Weather Widget (Mini) */}
            <View style={[styles.statCard, { flex: 1.5 }]}>
                <LinearGradient colors={['rgba(255, 214, 10, 0.1)', 'rgba(255, 100, 0, 0.05)']} style={styles.cardGradient}>
                     <MaterialCommunityIcons name="weather-sunny" size={24} color={THEME.gold} />
                     <Text style={styles.statValue}>24°C</Text>
                     <Text style={styles.statSub}>Sunny Day</Text>
                </LinearGradient>
            </View>
        </View>

        {/* --- MAIN ACTION GRID --- */}
        <View style={styles.gridContainer}>
            
            {/* 1. PLAN NEW TRIP (Hero) */}
            <TouchableOpacity 
                style={styles.heroCard}
                onPress={() => navigation.navigate('TripPlanning')}
            >
                <LinearGradient colors={[THEME.accent, '#5f27cd']} style={styles.heroGradient} start={{x:0, y:0}} end={{x:1, y:1}}>
                    <View style={styles.heroContent}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="map" size={28} color="#FFF" />
                        </View>
                        <View style={{flex:1}}>
                            <Text style={styles.heroTitle}>Plan New Trip</Text>
                            <Text style={styles.heroSub}>AI-Powered Itineraries</Text>
                        </View>
                        <Ionicons name="arrow-forward-circle" size={32} color="rgba(255,255,255,0.8)" />
                    </View>
                </LinearGradient>
            </TouchableOpacity>

            {/* 2nd Row: Features */}
            <View style={styles.featureRow}>
                
                {/* Weather Monitor */}
                <TouchableOpacity 
                    style={styles.featureCard}
                    onPress={() => navigation.navigate('WeatherMonitor')}
                >
                    <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.featureGradient}>
                        <Ionicons name="partly-sunny" size={28} color={THEME.gold} />
                        <Text style={styles.featureTitle}>Weather AI</Text>
                        <Text style={styles.featureSub}>Scan & Analyze</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* Packing Assistant */}
                <TouchableOpacity 
                    style={styles.featureCard}
                    onPress={() => navigation.navigate('Packing')}
                >
                    <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.featureGradient}>
                        <FontAwesome5 name="suitcase" size={24} color={THEME.secondary} />
                        <Text style={styles.featureTitle}>Smart Pack</Text>
                        <Text style={styles.featureSub}>Auto-Lists</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

            {/* 3rd Row: Intelligence */}
            <View style={styles.featureRow}>
                 {/* Crowd Intelligence */}
                 <TouchableOpacity 
                    style={styles.wideCard}
                    onPress={() => navigation.navigate('TourismAnalytics')}
                >
                    <LinearGradient colors={['rgba(0, 230, 118, 0.1)', 'rgba(0, 0, 0, 0)']} style={styles.wideGradient}>
                        <View style={{flexDirection:'row', alignItems:'center', gap:10}}>
                             <MaterialCommunityIcons name="google-analytics" size={28} color={THEME.success} />
                             <View>
                                 <Text style={styles.featureTitle}>Crowd Analytics</Text>
                                 <Text style={styles.featureSub}>Real-time tourist data</Text>
                             </View>
                        </View>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

        </View>

        {/* --- POPULAR DESTINATIONS (Restored) --- */}
        <Text style={styles.sectionTitle}>Popular Destinations</Text>
        {ALL_PLACES && ALL_PLACES.map((place, index) => (
             <PlaceCard key={place.id} place={place} navigation={navigation} theme={THEME} />
        ))}
        <View style={{ marginBottom: 20 }} />

        {/* --- SAFETY ZONE (Red Section) --- */}
        <Text style={styles.sectionTitle}>Safety & Survival</Text>
        <View style={styles.safetyRow}>
            
            {/* Guardian Eye (Direct Access) */}
            <TouchableOpacity 
                style={styles.safetyCard}
                onPress={() => navigation.navigate('Safety')}
            >
                 <MaterialCommunityIcons name="cctv" size={32} color={THEME.danger} />
                 <Text style={[styles.safetyText, { color: THEME.danger }]}>Guardian Eye</Text>
            </TouchableOpacity>

            {/* Offline Survival Kit */}
            <TouchableOpacity 
                style={[styles.safetyCard, { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: '#fff' }]}
                onPress={() => navigation.navigate('Survival')}
            >
                 <FontAwesome5 name="toolbox" size={28} color="#FFF" />
                 <Text style={styles.safetyText}>Survival Kit</Text>
            </TouchableOpacity>

        </View>
        
        <View style={{height: 100}} /> 
      </ScrollView>
      
      {/* Floating Check-In FAB */}
      <TouchableOpacity 
            style={styles.fab}
            onPress={() => navigation.navigate('CheckIn')}
        >
            <MaterialCommunityIcons name="qrcode-scan" size={24} color="#000" />
            <Text style={styles.fabText}>Check-In</Text>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  header: {
      paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, 
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  greeting: { color: 'rgba(255,255,255,0.6)', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 },
  appName: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 0.5 },
  
  scrollContent: { paddingHorizontal: 20 },
  
  // Stats Row
  statsRow: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  statCard: { height: 120, borderRadius: 20, overflow: 'hidden', backgroundColor: THEME.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardGradient: { flex: 1, padding: 15, justifyContent: 'space-between' },
  statHeader: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 'bold' },
  statValue: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  statSub: { color: 'rgba(255,255,255,0.5)', fontSize: 10 },
  statGraphLine: { height: 4, width: '60%', backgroundColor: THEME.primary, borderRadius: 2, marginTop: 5, opacity: 0.5 },

  // Grid
  gridContainer: { gap: 15, marginBottom: 30 },
  heroCard: { height: 100, borderRadius: 20, overflow: 'hidden' },
  heroGradient: { flex: 1, padding: 20, justifyContent: 'center' },
  heroContent: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  iconCircle: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  heroTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  heroSub: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },

  featureRow: { flexDirection: 'row', gap: 15 },
  featureCard: { flex: 1, height: 120, borderRadius: 20, overflow: 'hidden', backgroundColor: THEME.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  featureGradient: { flex: 1, padding: 15, alignItems: 'center', justifyContent: 'center', gap: 8 },
  featureTitle: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  featureSub: { color: 'rgba(255,255,255,0.5)', fontSize: 10 },

  wideCard: { width: '100%', height: 80, borderRadius: 20, overflow: 'hidden', backgroundColor: THEME.card, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  wideGradient: { flex: 1, paddingHorizontal: 20, justifyContent: 'center' },

  // Safety
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15, marginLeft: 5 },
  safetyRow: { flexDirection: 'row', gap: 15 },
  safetyCard: { flex: 1, height: 100, borderRadius: 16, backgroundColor: 'rgba(255, 0, 85, 0.1)', borderWidth: 1, borderColor: 'rgba(255, 0, 85, 0.3)', alignItems: 'center', justifyContent: 'center', gap: 8 },
  safetyText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },

  // FAB
  fab: { position: 'absolute', bottom: 30, width: 140, height: 50, backgroundColor: THEME.gold, borderRadius: 25, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, elevation: 10 },
  fabText: { fontWeight: 'bold', fontSize: 16 },
  
  // Place Card Styles
  placeCard: { marginBottom: 20, borderRadius: 24, overflow: 'hidden' },
  placeCardGradient: { borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)', overflow: 'hidden' },
  placeImageContainer: { width: '100%', height: 200, position: 'relative' },
  placeImage: { width: '100%', height: '100%' },
  placeImageOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%' },
  typeBadge: { position: 'absolute', top: 15, left: 15, borderRadius: 12, overflow: 'hidden' },
  typeBadgeGradient: { paddingHorizontal: 12, paddingVertical: 6 },
  typeBadgeText: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  ratingBadge: { position: 'absolute', top: 15, right: 15, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, gap: 4 },
  ratingText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  placeContent: { padding: 20 },
  placeTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  placeDesc: { fontSize: 13, color: 'rgba(255, 255, 255, 0.6)', marginBottom: 20, lineHeight: 20 },
  placeFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  priceLabel: { fontSize: 11, color: 'rgba(255, 255, 255, 0.5)', marginBottom: 4 },
  priceValue: { fontSize: 22, fontWeight: 'bold', color: '#00f5ff' },
  priceUnit: { fontSize: 12, color: 'rgba(255, 255, 255, 0.5)' },
  viewButton: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  viewButtonText: { fontWeight: 'bold', fontSize: 12 }
});

// Place Card Component (3D Style)
const PlaceCard = ({ place, navigation, theme }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.95}
      onPress={() => navigation.navigate('WeatherMonitor', { place })}
      style={styles.placeCard}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
        style={styles.placeCardGradient}
      >
        {/* Image with Overlay */}
        <View style={styles.placeImageContainer}>
          <Image source={{ uri: place.image }} style={styles.placeImage} />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.8)']}
            style={styles.placeImageOverlay}
          />
          {/* Type Badge */}
          <View style={styles.typeBadge}>
             <LinearGradient colors={[theme.accent, theme.secondary]} style={styles.typeBadgeGradient}>
              <Text style={styles.typeBadgeText}>{place.type}</Text>
             </LinearGradient>
          </View>
          {/* Rating Badge */}
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={12} color={theme.gold} />
            <Text style={styles.ratingText}>{place.rating}</Text>
          </View>
        </View>

        {/* Content */}
        <View style={styles.placeContent}>
          <Text style={styles.placeTitle}>{place.title}</Text>
          <Text style={styles.placeDesc} numberOfLines={2}>{place.desc}</Text>
          
          <View style={styles.placeFooter}>
            <View>
              <Text style={styles.priceLabel}>Starting from</Text>
              <Text style={styles.priceValue}>
                ₹{place.price}
                <Text style={styles.priceUnit}>/person</Text>
              </Text>
            </View>
            <View style={styles.viewButton}>
               <Text style={[styles.viewButtonText, { color: theme.primary }]}>Explore</Text>
               <Ionicons name="arrow-forward" size={14} color={theme.primary} />
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default DashboardScreen;
