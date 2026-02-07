import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, StatusBar, Animated, Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const TripPlanningScreen = ({ route, navigation }) => {
  const { targetPlace = 'Manali, HP' } = route.params || {};
  const [selectedTransport, setSelectedTransport] = useState('Car');
  const [selectedStay, setSelectedStay] = useState(null);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const THEME = {
    bg: '#0a0e27',
    bgGradient: ['#0a0e27', '#1a1f3a'],
    primary: '#00f5ff',
    secondary: '#ff006e',
    accent: '#8338ec',
    gold: '#ffd60a',
    text: '#ffffff',
    textDim: 'rgba(255, 255, 255, 0.6)',
  };

  const transports = [
    { id: 'Bus', icon: 'bus', color: [THEME.accent, THEME.secondary] },
    { id: 'Train', icon: 'train', color: [THEME.gold, '#ff8800'] },
    { id: 'Flight', icon: 'airplane', color: [THEME.primary, THEME.accent] },
    { id: 'Car', icon: 'car-sport', color: ['#22c55e', '#16a34a'] },
  ];

  const stays = [
    { id: 1, name: 'Eco Jungle Camp', type: 'Camp', price: '₹1200', icon: 'bonfire' },
    { id: 2, name: 'Mountain Resort', type: 'Luxury', price: '₹4500', icon: 'business' },
    { id: 3, name: 'Riverside Cabin', type: 'Cozy', price: '₹2000', icon: 'home' },
  ];

  const handleExecuteTrip = () => {
    navigation.navigate('MonitoringDashboard', { targetPlace: targetPlace });
  };

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.bg} translucent />
      
      {/* Animated Background */}
      <LinearGradient
        colors={THEME.bgGradient}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Floating Orbs */}
      <View style={styles.orb1} />
      <View style={styles.orb2} />
      <View style={styles.orb3} />

      <SafeAreaView style={styles.safeArea}>
        <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color={THEME.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Plan Adventure</Text>
            <View style={styles.headerSpacer} />
          </View>

          <ScrollView 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Destination Hero Card */}
            <LinearGradient
              colors={['rgba(0, 245, 255, 0.15)', 'rgba(131, 56, 236, 0.15)']}
              style={styles.heroCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.badge}>
                <LinearGradient colors={[THEME.primary, THEME.accent]} style={styles.badgeGradient}>
                  <Ionicons name="rocket" size={12} color="#000" />
                  <Text style={styles.badgeText}>EXPLORER MODE</Text>
                </LinearGradient>
              </View>
              <Text style={styles.heroSubtitle}>Adventure to</Text>
              <Text style={styles.heroTitle}>{targetPlace}</Text>
              <View style={styles.heroIconContainer}>
                <Ionicons name="location" size={60} color={THEME.primary} style={{ opacity: 0.3 }} />
              </View>
            </LinearGradient>

            {/* Transport Selection */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="car-sport" size={20} color={THEME.primary} />
                <Text style={styles.sectionTitle}>Choose Your Ride</Text>
              </View>
              <View style={styles.transportGrid}>
                {transports.map((item) => {
                  const isSelected = selectedTransport === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => setSelectedTransport(item.id)}
                      activeOpacity={0.9}
                      style={styles.transportCard}
                    >
                      <LinearGradient
                        colors={isSelected ? item.color : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
                        style={[
                          styles.transportGradient,
                          isSelected && { borderColor: item.color[0], borderWidth: 2 }
                        ]}
                      >
                        <Ionicons 
                          name={item.icon} 
                          size={32} 
                          color={isSelected ? '#000' : THEME.textDim} 
                        />
                        <Text style={[
                          styles.transportLabel,
                          isSelected && { color: '#000', fontWeight: 'bold' }
                        ]}>
                          {item.id}
                        </Text>
                        {isSelected && <View style={styles.selectedDot} />}
                      </LinearGradient>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Dynamic Transport Details */}
              <View style={styles.transportDetailsContainer}>
                {selectedTransport === 'Car' && (
                  <LinearGradient colors={['rgba(34, 197, 94, 0.1)', 'rgba(22, 163, 74, 0.05)']} style={styles.transportDetailBox}>
                     <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
                        <View>
                            <Text style={styles.detailTitle}>Road Trip Mode</Text>
                            <Text style={styles.detailSub}>280 km via NH44</Text>
                        </View>
                        <TouchableOpacity style={styles.actionButton} onPress={() => alert('Opening Navigation Maps...')}>
                            <Ionicons name="map" size={16} color="#fff" />
                            <Text style={styles.actionBtnText}>Track Route</Text>
                        </TouchableOpacity>
                     </View>
                     <View style={styles.mapPreviewPlaceholder}>
                        <Ionicons name="navigate-circle" size={40} color="rgba(34, 197, 94, 0.6)" />
                        <Text style={{color:'rgba(255,255,255,0.4)', fontSize:12, marginTop:5}}>Map Preview</Text>
                     </View>
                  </LinearGradient>
                )}

                {(selectedTransport === 'Train' || selectedTransport === 'Bus') && (
                   <LinearGradient colors={selectedTransport === 'Train' ? ['rgba(255, 214, 10, 0.1)', 'rgba(255, 136, 0, 0.05)'] : ['rgba(131, 56, 236, 0.1)', 'rgba(255, 0, 110, 0.05)']} style={styles.transportDetailBox}>
                      <Text style={styles.detailTitle}>{selectedTransport} Route & Stoppages</Text>
                      <View style={styles.timelineContainer}>
                          {['New Delhi (Start)', 'Ambala Cantt', 'Chandigarh', 'Manali (End)'].map((stop, index) => (
                              <View key={index} style={styles.timelineItem}>
                                  <View style={[styles.timelineDot, { backgroundColor: index === 0 || index === 3 ? THEME.primary : 'rgba(255,255,255,0.3)' }]} />
                                  <Text style={[styles.timelineText, { fontWeight: index===0||index===3?'bold':'normal', color: index===0||index===3?'#fff':'rgba(255,255,255,0.6)' }]}>{stop}</Text>
                                  {index < 3 && <View style={styles.timelineLine} />}
                              </View>
                          ))}
                      </View>
                   </LinearGradient>
                )}
              </View>
            </View>

            {/* Accommodation */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="bed" size={20} color={THEME.gold} />
                <Text style={styles.sectionTitle}>Select Accommodation</Text>
              </View>
              {stays.map((stay) => {
                const isSelected = selectedStay === stay.id;
                return (
                  <TouchableOpacity
                    key={stay.id}
                    onPress={() => setSelectedStay(stay.id)}
                    activeOpacity={0.9}
                    style={styles.stayCard}
                  >
                    <LinearGradient
                      colors={isSelected 
                        ? ['rgba(255, 214, 10, 0.2)', 'rgba(255, 0, 110, 0.2)']
                        : ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']
                      }
                      style={[
                        styles.stayGradient,
                        isSelected && { borderColor: THEME.gold, borderWidth: 2 }
                      ]}
                    >
                      <View style={styles.stayIconBox}>
                        <LinearGradient
                          colors={isSelected ? [THEME.gold, '#ff8800'] : ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                          style={styles.stayIconGradient}
                        >
                          <Ionicons 
                            name={stay.icon} 
                            size={24} 
                            color={isSelected ? '#000' : THEME.textDim} 
                          />
                        </LinearGradient>
                      </View>
                      <View style={styles.stayInfo}>
                        <Text style={styles.stayName}>{stay.name}</Text>
                        <View style={styles.stayTypeBadge}>
                          <Text style={styles.stayType}>{stay.type}</Text>
                        </View>
                      </View>
                      <View style={styles.stayPriceBox}>
                        <Text style={[styles.stayPrice, isSelected && { color: THEME.gold }]}>
                          {stay.price}
                        </Text>
                        <Text style={styles.stayPriceLabel}>/night</Text>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Quick Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(0, 245, 255, 0.1)', 'rgba(131, 56, 236, 0.1)']}
                  style={styles.statGradient}
                >
                  <Ionicons name="time" size={20} color={THEME.primary} />
                  <Text style={styles.statValue}>3 Days</Text>
                  <Text style={styles.statLabel}>Duration</Text>
                </LinearGradient>
              </View>
              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(255, 214, 10, 0.1)', 'rgba(255, 136, 0, 0.1)']}
                  style={styles.statGradient}
                >
                  <Ionicons name="people" size={20} color={THEME.gold} />
                  <Text style={styles.statValue}>2-4</Text>
                  <Text style={styles.statLabel}>Group Size</Text>
                </LinearGradient>
              </View>
              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(34, 197, 94, 0.1)', 'rgba(22, 163, 74, 0.1)']}
                  style={styles.statGradient}
                >
                  <Ionicons name="navigate" size={20} color="#22c55e" />
                  <Text style={styles.statValue}>280 km</Text>
                  <Text style={styles.statLabel}>Distance</Text>
                </LinearGradient>
              </View>
            </View>

            <View style={{ height: 120 }} />
          </ScrollView>

          {/* Bottom CTA Button */}
          <View style={styles.bottomContainer}>
            <TouchableOpacity 
              activeOpacity={0.9} 
              onPress={handleExecuteTrip}
              style={styles.ctaButton}
            >
              <LinearGradient
                colors={[THEME.primary, THEME.accent]}
                style={styles.ctaGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.ctaText}>Start Adventure</Text>
                <Ionicons name="rocket" size={20} color="#000" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { padding: 20, paddingTop: 10 },

  // Orbs
  orb1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.08)',
    top: -80,
    right: -100,
    shadowColor: '#00f5ff',
    shadowOpacity: 0.4,
    shadowRadius: 40,
  },
  orb2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 0, 110, 0.06)',
    bottom: 100,
    left: -70,
    shadowColor: '#ff006e',
    shadowOpacity: 0.3,
    shadowRadius: 30,
  },
  orb3: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(131, 56, 236, 0.05)',
    top: '40%',
    right: -60,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 15,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 245, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 245, 255, 0.2)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  headerSpacer: { width: 40 },

  // Hero Card
  heroCard: {
    borderRadius: 24,
    padding: 25,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#00f5ff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 15,
  },
  badgeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 5,
  },
  badgeText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 5,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  heroIconContainer: {
    position: 'absolute',
    right: 20,
    top: 30,
  },

  // Sections
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },

  // Transport
  transportGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transportCard: {
    width: '23%',
    aspectRatio: 0.85,
    borderRadius: 16,
    overflow: 'hidden',
  },
  transportGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    position: 'relative',
  },
  transportLabel: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 8,
    fontWeight: '600',
  },
  selectedDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#000',
  },
  transportDetailsContainer: {
      marginTop: 20,
  },
  transportDetailBox: {
      padding: 15,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
  },
  detailTitle: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 16,
      marginBottom: 5,
  },
  detailSub: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: 12,
  },
  actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.1)',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 20,
      gap: 5,
  },
  actionBtnText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
  },
  mapPreviewPlaceholder: {
      height: 100,
      backgroundColor: 'rgba(0,0,0,0.2)',
      marginTop: 15,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.05)',
      borderStyle: 'dashed',
  },
  timelineContainer: {
      marginTop: 15,
      paddingLeft: 10,
  },
  timelineItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 20,
      position: 'relative',
  },
  timelineDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginRight: 15,
  },
  timelineLine: {
      position: 'absolute',
      left: 4,
      top: 10,
      bottom: -30,
      width: 2,
      backgroundColor: 'rgba(255,255,255,0.1)',
  },
  timelineText: {
      fontSize: 14,
  },

  // Stay Cards
  stayCard: {
    marginBottom: 15,
    borderRadius: 18,
    overflow: 'hidden',
  },
  stayGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 18,
  },
  stayIconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    overflow: 'hidden',
    marginRight: 15,
  },
  stayIconGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stayInfo: {
    flex: 1,
  },
  stayName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  stayTypeBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  stayType: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  stayPriceBox: {
    alignItems: 'flex-end',
  },
  stayPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#00f5ff',
  },
  stayPriceLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.4)',
    marginTop: 2,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  statGradient: {
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.5)',
  },

  // Bottom CTA
  bottomContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  ctaButton: {
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#00f5ff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 0.5,
  },
});

export default TripPlanningScreen;