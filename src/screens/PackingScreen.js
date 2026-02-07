import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  Alert, 
  ActivityIndicator, 
  Animated, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';


// Assuming you have this component, otherwise remove/comment it
import VoiceAssistant from '../components/VoiceAssistant';

// --- Static Data ---
const PACKING_CATEGORIES = {
  'HillStation': [
    { id: 'static1', name: 'Trekking Boots', category: 'Recommended', packed: false },
    { id: 'static2', name: 'Woolen Socks', category: 'Recommended', packed: false },
    { id: 'static3', name: 'Thermals', category: 'Recommended', packed: false },
  ],
  'Beach': [
    { id: 'static1', name: 'Swimwear', category: 'Recommended', packed: false },
    { id: 'static2', name: 'Flip Flops', category: 'Recommended', packed: false },
    { id: 'static3', name: 'Sunglasses', category: 'Recommended', packed: false },
  ],
  'City': [
    { id: 'static1', name: 'Walking Shoes', category: 'Recommended', packed: false },
    { id: 'static2', name: 'Power Bank', category: 'Recommended', packed: false },
    { id: 'static3', name: 'Daypack', category: 'Recommended', packed: false },
  ],
  'Adventure': [
    { id: 'static1', name: 'Rope & Carabiner', category: 'Recommended', packed: false },
    { id: 'static2', name: 'Swiss Knife', category: 'Recommended', packed: false },
    { id: 'static3', name: 'Headlamp', category: 'Recommended', packed: false },
  ],
  'Desert': [
    { id: 'static1', name: 'Cotton Scarf', category: 'Recommended', packed: false },
    { id: 'static2', name: 'Goggles', category: 'Recommended', packed: false },
    { id: 'static3', name: 'Sun Hat', category: 'Recommended', packed: false },
  ]
};

const BASIC_ITEMS = [
  { id: 'b1', name: 'ID Proof (Aadhar/DL)', category: 'Basic', packed: false },
  { id: 'b2', name: 'Phone Charger', category: 'Basic', packed: false },
  { id: 'b3', name: 'Cash/Cards', category: 'Basic', packed: false },
  { id: 'b4', name: 'First Aid Kit', category: 'Basic', packed: false },
];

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

export default function PackingScreen({ route, navigation }) {
  const { place } = route.params || {};
  const placeTitle = place?.title || 'Trip';
  const placeType = place?.type || 'Adventure';

  const [items, setItems] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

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

  // Weather Fetch Logic
  useEffect(() => {
    const fetchWeatherAndGenerateList = async () => {
      setLoading(true);
      let liveWeather = { temp: '--', condition: 'Loading...', icon: 'weather-cloudy' };
      let dynamicGear = [];

      try {
        let lat = 0, lon = 0;
        const searchStr = placeTitle.toLowerCase();

        // Simple coordinate mapping (Mock Geocoding)
        if (searchStr.includes('manali')) { lat = 32.2396; lon = 77.1887; }
        else if (searchStr.includes('shimla')) { lat = 31.1048; lon = 77.1734; }
        else if (searchStr.includes('goa')) { lat = 15.2993; lon = 74.1240; }
        else if (searchStr.includes('leh') || searchStr.includes('ladakh')) { lat = 34.1526; lon = 77.5770; }
        else if (searchStr.includes('rishikesh')) { lat = 30.0869; lon = 78.2676; }
        else {
          // Defaults based on type
          if (placeType === 'HillStation') { lat = 32.2396; lon = 77.1887; }
          else { lat = 28.6139; lon = 77.2090; } // Delhi Default
        }

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const data = await response.json();

        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        let conditionText = "Pleasant";
        let iconName = "weather-cloudy";

        if (temp <= 0) { conditionText = "Freezing"; iconName = "weather-snowy-heavy"; }
        else if (temp > 0 && temp <= 10) { conditionText = "Cold"; iconName = "weather-snowy"; }
        else if (temp > 10 && temp <= 20) { conditionText = "Chilly"; iconName = "weather-partly-cloudy"; }
        else if (temp > 20 && temp < 30) { conditionText = "Clear"; iconName = "weather-sunny"; }
        else { conditionText = "Hot"; iconName = "weather-sunny-alert"; }

        liveWeather = { temp: temp, condition: conditionText, icon: iconName };

        // Generate Dynamic Gear based on Weather
        if (temp <= 0) {
          dynamicGear.push({ id: 'w_ext1', name: 'Heavy Down Jacket', category: 'Weather', packed: false });
          dynamicGear.push({ id: 'w_ext2', name: 'Thermal Innerwear', category: 'Weather', packed: false });
          dynamicGear.push({ id: 'w_ext3', name: 'Woolen Gloves & Cap', category: 'Weather', packed: false });
        } else if (temp > 0 && temp <= 10) {
          dynamicGear.push({ id: 'w1', name: 'Fleece Jacket', category: 'Weather', packed: false });
          dynamicGear.push({ id: 'w2', name: 'Warm Socks', category: 'Weather', packed: false });
        } else if (temp > 10 && temp < 20) {
          dynamicGear.push({ id: 'w1', name: 'Light Jacket/Hoodie', category: 'Weather', packed: false });
        } else if (temp > 25) {
          dynamicGear.push({ id: 'w1', name: 'Sunscreen', category: 'Weather', packed: false });
          dynamicGear.push({ id: 'w2', name: 'Cap/Hat', category: 'Weather', packed: false });
        }

        if (wind > 15) {
          dynamicGear.push({ id: 'w3', name: 'Windcheater', category: 'Weather', packed: false });
        }

      } catch (e) {
        console.log("Weather Fetch Failed", e);
        liveWeather = { temp: 'N/A', condition: 'Offline', icon: 'wifi-off' };
      }

      setWeather(liveWeather);

      const placeSpecificItems = PACKING_CATEGORIES[placeType] || PACKING_CATEGORIES['Adventure'];

      setItems([
        ...JSON.parse(JSON.stringify(BASIC_ITEMS)),
        ...JSON.parse(JSON.stringify(dynamicGear)),
        ...JSON.parse(JSON.stringify(placeSpecificItems))
      ]);

      setLoading(false);
    };

    fetchWeatherAndGenerateList();
  }, [placeTitle, placeType]);

  const toggleItem = (id) => {
    setItems(prevItems => prevItems.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
  };

  const readiness = useMemo(() => {
    if (items.length === 0) return 0;
    const packedCount = items.filter(i => i.packed).length;
    return Math.round((packedCount / items.length) * 100);
  }, [items]);

  const handleFinishPacking = () => {
    const essentialsUnpacked = items.filter(i => i.category === 'Basic' && !i.packed);
    const weatherUnpacked = items.filter(i => i.category === 'Weather' && !i.packed);

    if (essentialsUnpacked.length > 0) {
      if(Platform.OS === 'web') alert("Hold On! You need essentials.");
      else Alert.alert("Hold On! 🛑", "You absolutely need Essentials (ID, Charger, Money).");
      return;
    }

    if (weatherUnpacked.length > 0) {
      if(Platform.OS === 'web') {
          if(confirm(`Weather Warning! It's ${weather.temp}°C. You missed gear. Continue?`)) {
              navigation.navigate('MonitoringDashboard', { targetPlace: placeTitle });
          }
      } else {
          Alert.alert(
            "Weather Warning ⚠️",
            `It's currently ${weather.temp}°C (${weather.condition}) there! You missed important gear like '${weatherUnpacked[0].name}'.`,
            [
              { text: "Pack Now", style: "cancel" },
              { text: "I'll Manage", onPress: () => navigation.navigate('MonitoringDashboard', { targetPlace: placeTitle }) }
            ]
          );
      }
    } else {
      navigation.navigate('MonitoringDashboard', { targetPlace: placeTitle });
    }
  };

  const handleVoiceAction = (action) => {
    if (action === 'CHECK_ALL') {
      setItems(prev => prev.map(i => ({ ...i, packed: true })));
    }
  };

  const renderItemList = (listItems) => (
    listItems.map((item) => (
      <TouchableOpacity key={item.id} onPress={() => toggleItem(item.id)} activeOpacity={0.7}>
        <LinearGradient
          colors={item.packed 
            ? ['rgba(0, 245, 255, 0.15)', 'rgba(131, 56, 236, 0.15)']
            : [THEME.card, 'rgba(255, 255, 255, 0.02)']
          }
          style={[styles.itemCard, item.packed && { borderColor: THEME.primary }]}
        >
          <View style={[styles.checkbox, item.packed && { backgroundColor: THEME.primary, borderColor: THEME.primary }]}>
             {item.packed && <Ionicons name="checkmark" size={14} color="#000" />}
          </View>
          
          <Text style={[styles.itemName, item.packed && styles.itemPacked]}>
            {item.name}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    ))
  );

  return (
    // ✅ FIX: Main Container flex: 1 with Dark BG ensures no white screen
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.bg} translucent />
      
      {/* Animated Background */}
      <LinearGradient
        colors={THEME.bgGradient}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Floating Orbs */}
      <View style={styles.orb1} pointerEvents="none" />
      <View style={styles.orb2} pointerEvents="none" />

      <SafeAreaView style={{ flex: 1 }}>
        <Animated.View style={{ flex: 1, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={24} color={THEME.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Gear Check 🎒</Text>
            <View style={{ width: 40 }} />
          </View>

          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            showsVerticalScrollIndicator={false}
            style={{ backgroundColor: 'transparent' }} // Ensure scrollview doesn't have white bg
          >

            {/* Readiness & Weather Card */}
            <LinearGradient
              colors={['rgba(0, 245, 255, 0.1)', 'rgba(131, 56, 236, 0.05)']}
              style={styles.statsCard}
            >
              <View style={styles.statsRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>Destination</Text>
                  <Text style={styles.destination}>{placeTitle.split(',')[0]}</Text>
                  {loading ? (
                    <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
                         <ActivityIndicator size="small" color={THEME.primary} />
                         <Text style={{color: THEME.textDim, marginLeft: 8, fontSize: 12}}>Fetching Forecast...</Text>
                    </View>
                  ) : (
                    <View style={styles.weatherRow}>
                      <MaterialCommunityIcons name={weather?.icon} size={32} color={THEME.gold} />
                      <View style={{ marginLeft: 10 }}>
                        <Text style={styles.weatherTemp}>{weather?.temp}°C</Text>
                        <Text style={styles.weatherCondition}>{weather?.condition}</Text>
                      </View>
                    </View>
                  )}
                </View>
                
                {/* Readiness Circle */}
                <View style={styles.readinessCircle}>
                  <LinearGradient
                    colors={readiness === 100 ? [THEME.primary, THEME.accent] : [THEME.secondary, '#ff8800']}
                    style={styles.circleGradient}
                  >
                    <Text style={styles.readinessPercent}>{readiness}%</Text>
                    <Text style={styles.readinessLabel}>Ready</Text>
                  </LinearGradient>
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressBg}>
                <LinearGradient
                  colors={readiness === 100 ? [THEME.primary, THEME.accent] : [THEME.secondary, '#ff8800']}
                  style={[styles.progressFill, { width: `${readiness}%` }]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
              </View>
              <Text style={styles.progressHint}>
                {readiness === 100 ? "✅ Fully Equipped!" : "Pack essentials to proceed"}
              </Text>
            </LinearGradient>

            {/* Essentials Section */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="shield-checkmark" size={20} color={THEME.secondary} />
                <Text style={[styles.sectionTitle, { color: THEME.secondary }]}>Essentials</Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>REQUIRED</Text>
                </View>
              </View>
              {renderItemList(items.filter(i => i.category === 'Basic'))}
            </View>

            {/* Weather Gear Section */}
            {!loading && items.some(i => i.category === 'Weather') && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Ionicons name="partly-sunny" size={20} color={THEME.gold} />
                  <Text style={[styles.sectionTitle, { color: THEME.gold }]}>Weather Gear</Text>
                  <View style={[styles.requiredBadge, { backgroundColor: 'rgba(255, 214, 10, 0.2)' }]}>
                    <Text style={[styles.requiredText, { color: THEME.gold }]}>{weather?.temp}°C</Text>
                  </View>
                </View>
                {renderItemList(items.filter(i => i.category === 'Weather'))}
              </View>
            )}

            {/* Place Specific Gear */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <FontAwesome5 name="map-marked-alt" size={18} color={THEME.primary} />
                <Text style={[styles.sectionTitle, { color: THEME.primary }]}>{placeType} Gear</Text>
              </View>
              {renderItemList(items.filter(i => i.category === 'Recommended'))}
            </View>

            {/* ✅ FIX: Spacer for Bottom Footer */}
            <View style={{ height: 120 }} />
          </ScrollView>

          {/* Bottom CTA */}
          <View style={styles.footer}>
            <TouchableOpacity
              onPress={handleFinishPacking}
              activeOpacity={0.9}
              disabled={items.filter(i => i.category === 'Basic' && !i.packed).length > 0}
            >
              <LinearGradient
                colors={items.filter(i => i.category === 'Basic' && !i.packed).length > 0 
                  ? ['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']
                  : [THEME.primary, THEME.accent]
                }
                start={{x: 0, y: 0}} end={{x: 1, y: 0}}
                style={styles.ctaButton}
              >
                <Text style={[
                  styles.ctaText,
                  items.filter(i => i.category === 'Basic' && !i.packed).length > 0 && { color: THEME.textDim }
                ]}>
                  {items.filter(i => i.category === 'Basic' && !i.packed).length > 0 
                    ? "Pack Essentials First 🔒"
                    : "All Packed! Start Journey 🚀"
                  }
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Voice Assistant Overlay (if exists) */}
          <VoiceAssistant onAction={handleVoiceAction} />
          
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  
  // Orbs
  orb1: {
    position: 'absolute', width: 250, height: 250, borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.06)', top: -100, left: -100,
    shadowColor: THEME.primary, shadowOpacity: 0.3, shadowRadius: 40,
  },
  orb2: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(255, 0, 110, 0.05)', bottom: 150, right: -60,
  },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: Platform.OS === 'android' ? 50 : 20 },
  backBtn: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0, 245, 255, 0.1)',
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(0, 245, 255, 0.2)',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff', textShadowColor: THEME.primary, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 10 },

  scrollContent: { paddingHorizontal: 20 },

  // Stats Card
  statsCard: {
    borderRadius: 24, padding: 25, marginBottom: 25, borderWidth: 1, borderColor: THEME.cardBorder,
    shadowColor: THEME.primary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10,
  },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  label: { fontSize: 11, color: THEME.textDim, fontWeight: '600', textTransform: 'uppercase', marginBottom: 5 },
  destination: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  weatherRow: { flexDirection: 'row', alignItems: 'center' },
  weatherTemp: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  weatherCondition: { fontSize: 12, color: THEME.textDim },
  
  readinessCircle: { width: 90, height: 90, borderRadius: 45, overflow: 'hidden' },
  circleGradient: { flex: 1, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 45 },
  readinessPercent: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  readinessLabel: { fontSize: 10, color: '#000', fontWeight: '600' },
  
  progressBg: { height: 6, backgroundColor: 'rgba(0, 0, 0, 0.3)', borderRadius: 3, overflow: 'hidden', marginBottom: 10 },
  progressFill: { height: '100%', borderRadius: 3 },
  progressHint: { fontSize: 11, color: THEME.textDim, textAlign: 'center' },

  // Sections
  section: { marginBottom: 25 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  requiredBadge: { backgroundColor: 'rgba(255, 0, 110, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  requiredText: { fontSize: 9, fontWeight: 'bold', color: THEME.secondary },

  // Items
  itemCard: {
    flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 10,
    borderWidth: 1, borderColor: THEME.cardBorder, gap: 12,
  },
  checkbox: {
      width: 24, height: 24, borderRadius: 8, borderWidth: 2, borderColor: THEME.textDim,
      alignItems: 'center', justifyContent: 'center'
  },
  itemName: { flex: 1, fontSize: 15, color: '#fff', fontWeight: '500' },
  itemPacked: { color: THEME.textDim, textDecorationLine: 'line-through' },

  // Footer
  footer: { position: 'absolute', bottom: 30, left: 20, right: 20 },
  ctaButton: {
    paddingVertical: 18, borderRadius: 18, alignItems: 'center',
    shadowColor: THEME.primary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 15,
  },
  ctaText: { fontSize: 15, fontWeight: 'bold', color: '#000', letterSpacing: 0.5 },
});