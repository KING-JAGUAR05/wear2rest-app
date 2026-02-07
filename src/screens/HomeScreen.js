
import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView, Animated, Dimensions, Image } from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { ALL_PLACES } from '../data/placeData';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  const QuickAction = ({ title, icon, color, startColor, endColor, onPress }) => (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.quickActionContainer}>
      <BlurView intensity={20} tint="dark" style={styles.quickActionBlur}>
        <LinearGradient
          colors={[startColor, endColor]}
          style={styles.quickActionIcon}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {icon}
        </LinearGradient>
        <Text style={styles.quickActionTitle}>{title}</Text>
      </BlurView>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Background Gradient */}
      <LinearGradient
        colors={['#0a0e27', '#1a1f3a', '#0a0e27']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <SafeAreaHeader>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Afternoon,</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.username}>Explorer</Text>
              <Text style={{ fontSize: 20, marginLeft: 5 }}>🚀</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.profileBtn}>
            <Image 
              source={{ uri: 'https://ui-avatars.com/api/?name=Explorer&background=random' }} 
              style={styles.profileImg} 
            />
            <View style={styles.onlineBadge} />
          </TouchableOpacity>
        </View>
      </SafeAreaHeader>
      
      <Animated.ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        {/* Status Cards Row */}
        <View style={styles.statusRow}>
          {/* Safety Score Card */}
          <View style={styles.statusCardContainer}>
            <BlurView intensity={30} tint="dark" style={styles.statusCard}>
              <View style={styles.statusHeader}>
                <MaterialCommunityIcons name="shield-check" size={20} color="#00ff9d" />
                <Text style={styles.statusLabel}>Safety Score</Text>
              </View>
              <Text style={styles.statusValue}>98%</Text>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '98%', backgroundColor: '#00ff9d' }]} />
              </View>
            </BlurView>
          </View>

          {/* Weather Card */}
          <TouchableOpacity 
            style={styles.statusCardContainer}
            onPress={() => navigation.navigate('WeatherMonitor', { place: ALL_PLACES[0] })}
          >
            <BlurView intensity={30} tint="dark" style={styles.statusCard}>
               <View style={styles.statusHeader}>
                <MaterialCommunityIcons name="weather-partly-cloudy" size={20} color="#ffd60a" />
                <Text style={styles.statusLabel}>Manali</Text>
              </View>
              <Text style={styles.statusValue}>12°C</Text>
              <Text style={styles.statusSubtext}>Partly Cloudy</Text>
            </BlurView>
          </TouchableOpacity>
        </View>

        {/* Hero Action: Plan New Trip */}
        <TouchableOpacity 
          activeOpacity={0.9}
          onPress={() => navigation.navigate('TripPlanning')}
          style={styles.heroBtnContainer}
        >
          <LinearGradient
            colors={['#4f46e5', '#8338ec']} // Indigo to Purple
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroBtn}
          >
            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                 <MaterialCommunityIcons name="map-search-outline" size={18} color="rgba(255,255,255,0.8)" />
              </View>
              <Text style={styles.heroBtnTitle}>Plan New Trip</Text>
            </View>
            <View style={styles.heroIconCircle}>
               <Ionicons name="search" size={24} color="#FFF" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsGrid}>
          <QuickAction 
            title="Smart Pack" 
            icon={<MaterialIcons name="luggage" size={24} color="#FFF" />}
            startColor="#00f2fe" endColor="#4facfe" // Cyan Blue
            onPress={() => navigation.navigate('Packing', { place: ALL_PLACES[0] })} // Default for demo
          />
          <QuickAction 
            title="Crowd Intel" 
            icon={<Ionicons name="people" size={24} color="#FFF" />}
            startColor="#43e97b" endColor="#38f9d7" // Green
            onPress={() => navigation.navigate('TourismAnalytics')}
          />
           <QuickAction 
            title="Guardian Eye" 
            icon={<MaterialCommunityIcons name="eye-off" size={24} color="#FFF" />}
            startColor="#fa709a" endColor="#fee140" // Pink/Yellow
            onPress={() => navigation.navigate('Survival')} // Assuming Survival is the safety feature
          />
           <TouchableOpacity style={styles.seeAllBtn}>
             <Text style={styles.seeAllText}>See All</Text>
           </TouchableOpacity>
        </View>

        {/* Trending Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Trending Now</Text>
          <TouchableOpacity>
            <Text style={styles.sectionLink}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingRight: 10 }}>
          {ALL_PLACES.map((place, index) => (
            <TouchableOpacity 
              key={place.id}
              activeOpacity={0.9}
              style={styles.trendCard}
              onPress={() => navigation.navigate('WeatherMonitor', { place })}
            >
              <Image source={{ uri: place.image }} style={styles.trendImg} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.trendOverlay}
              >
                <Text style={styles.trendTitle}>{place.title}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="location-sharp" size={12} color="#cbd5e1" />
                  <Text style={styles.trendLoc} numberOfLines={1}>{place.title.split(',')[0]} • { (Math.random() * 10 + 2).toFixed(1) } mi</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>
    </View>
  );
};

// Helper for top padding relative to SafeArea
const SafeAreaHeader = ({ children }) => (
  <View style={{ paddingTop: 50, paddingHorizontal: 20, paddingBottom: 10 }}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#94a3b8',
    fontWeight: '500',
  },
  username: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  profileBtn: {
    position: 'relative',
  },
  profileImg: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00ff9d',
    borderWidth: 2,
    borderColor: '#0a0e27',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  
  // Status Row
  statusRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 15,
    marginBottom: 20,
  },
  statusCardContainer: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    height: 110, // Fixed height for consistency
  },
  statusCard: {
    flex: 1,
    padding: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'space-between',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusLabel: {
    fontSize: 12,
    color: '#cbd5e1',
    fontWeight: '600',
  },
  statusValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  statusSubtext: {
    fontSize: 12,
    color: '#94a3b8',
  },
  progressBarBg: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    marginTop: 5,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },

  // Hero Button
  heroBtnContainer: {
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 25,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  heroBtn: {
    padding: 20,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroBtnTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  heroIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  // Quick Actions Grid
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12, // Gap between items
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  quickActionContainer: {
    width: (width - 40 - 24) / 3.2, // ~3 items per row accounting for gaps
    // Actually visual ref shows 2 main rows? No, it shows:
    // [Smart Pack] [Crowd Intel] [Guardian Eye]
    // [See All] (maybe smaller)
    // Let's stick to 3 in a row or 2x2. The image had 3 + See All in a row?
    // "Smart Pack", "Crowd Intel", "Guardian Eye", "See All" -> 4 items.
    // Let's fit 4 in a row? Or 2x2 grid.
    // The image shows 3 large buttons and a small "See All" text link perhaps? 
    // "See All" is aligned to bottom right of grid usually.
    // I'll make it 3 items wide row and "See All" below or aside?
    // Let's try 3 items in a row, size ~30%.
    aspectRatio: 1,
    borderRadius: 18,
    overflow: 'hidden',
  },
  quickActionBlur: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 10,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#cbd5e1',
    textAlign: 'center',
  },
  seeAllBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    // width: (width - 40 - 24) / 4, 
    // Let's actually put See All as a text link below grid or to the right of section title?
    // The design has it as a 4th item or just link.
    // I'll make it a text link aligned right below the grid for now.
    position: 'absolute',
    right: 20,
    top: -30, // Move into section header logic if I had one for this grid
  },
  seeAllText: {
    color: '#4f46e5',
    fontWeight: '600',
    fontSize: 12,
  },

  // Trending
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  sectionLink: {
    color: '#4f46e5',
    fontSize: 13,
    fontWeight: '600',
  },
  trendCard: {
    width: 200,
    height: 140,
    borderRadius: 20,
    marginRight: 15,
    overflow: 'hidden',
  },
  trendImg: {
    width: '100%',
    height: '100%',
  },
  trendOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingTop: 40,
  },
  trendTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  trendLoc: {
    color: '#cbd5e1',
    fontSize: 12,
    fontWeight: '500',
  },
});

export default HomeScreen;
