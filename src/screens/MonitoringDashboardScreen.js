import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView, Modal, TextInput, Alert, Animated, StatusBar, ImageBackground, Dimensions } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import VoiceAssistant from '../components/VoiceAssistant';

const { width } = Dimensions.get('window');

const PLACE_COORDINATES = {
  'Manali, HP': { lat: 32.2432, lon: 77.1892 },
 'Shimla, HP': { lat: 31.1048, lon: 77.1734 },
  'Goa Beaches': { lat: 15.2993, lon: 74.1240 },
  'Rishikesh': { lat: 30.0869, lon: 78.2676 },
  'Leh Ladakh': { lat: 34.1526, lon: 77.5770 },
};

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

export default function MonitoringDashboardScreen({ route, navigation }) {
  const { targetPlace } = route.params || { targetPlace: 'Manali, HP' };

  const [myLocation, setMyLocation] = useState(null);
  const [myWeather, setMyWeather] = useState({ temp: '--', condition: 'Loading...' });
  const [targetWeather, setTargetWeather] = useState({ temp: '--', condition: 'Loading...' });
  const [startLocation, setStartLocation] = useState('Locating you...');
  const [tripMode, setTripMode] = useState(null);
  const [itinerary, setItinerary] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [ecoModalVisible, setEcoModalVisible] = useState(false); // Eco Quest Modal State
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [isTracking, setIsTracking] = useState(false);
  const [stopsList, setStopsList] = useState([]); // Dynamic Route Stops

  // AUTHENTICITY ANALYTICS (Local Lens)
  const [isLocalLens, setIsLocalLens] = useState(false);

  // STORE-AND-FORWARD ANALYTICS STATE
  const [isOffline, setIsOffline] = useState(false);
  const [offlineQueue, setOfflineQueue] = useState(0); // Count of stored points
  const [isSyncing, setIsSyncing] = useState(false);

  // Simulate Tracking Data Stream
  useEffect(() => {
    let interval;
    if (isTracking || isOffline) { // Only track if Guardian Mode or Offline Simul is active
        interval = setInterval(() => {
            if (isOffline) {
                setOfflineQueue(prev => prev + 1); // Store locally
            } else {
                // Uploading live... (Mock)
            }
        }, 3000); // Generate point every 3s
    }
    return () => clearInterval(interval);
  }, [isTracking, isOffline]);

  // Network Simulation
  const toggleNetwork = () => {
    if (isOffline) {
        // Switching to ONLINE -> SYNC
        setIsOffline(false);
        if (offlineQueue > 0) {
            setIsSyncing(true);
            setTimeout(() => {
                Alert.alert("Cloud Sync ☁️", `Successfully uploaded ${offlineQueue} buffered data points via Mesh/Network!`);
                setOfflineQueue(0);
                setIsSyncing(false);
            }, 2000); // Fake sync time
        }
    } else {
        // Switching to OFFLINE
        setIsOffline(true);
        Alert.alert("Offline Mode 🔌", "Entered Dead Zone. Switching to Store-and-Forward Analytics.\n\nYour data is being buffered locally.");
    }
  };

  const toggleLocalLens = () => {
      if (!isLocalLens) {
          Alert.alert("Authenticity Analytics 🕶️", "Analyzing movement patterns...\n\n❌ Filtering Tourist Traps (Generic)\n✅ Highlighting Local Hubs (90%+ resident footfall)");
          setIsLocalLens(true);
      } else {
          setIsLocalLens(false);
      }
  };

  const openTransport = () => {
       if (isLocalLens) {
           Alert.alert("Local Transport 🚜", "Locals prefer shared jeeps here. Showing stands...");
           Linking.openURL(`https://www.google.com/maps/search/shared+jeep+stand+in+${targetPlace.replace(" ", "+")}`);
       } else {
           // Default Uber
           const coords = PLACE_COORDINATES[targetPlace] || { lat: 32.2432, lon: 77.1892 };
           const link = `https://m.uber.com/ul/?action=setPickup&client_id=YOUR_ID&pickup=my_location&dropoff[latitude]=${coords.lat}&dropoff[longitude]=${coords.lon}&dropoff[nickname]=${targetPlace}`;
           Linking.openURL(link).catch(() => Alert.alert("Uber Not Found", "Opening browser..."));
       }
  };

  const openHotels = () => {
      const query = isLocalLens ? `homestays and guest houses in ${targetPlace}` : `hotels in ${targetPlace}`;
      Linking.openURL(`https://www.google.com/search?q=${query.replace(" ", "+")}`);
  };

  const openFood = () => {
      const query = isLocalLens ? `authentic local dhabas in ${targetPlace}` : `best restaurants in ${targetPlace}`;
      Linking.openURL(`https://www.google.com/maps/search/${query.replace(" ", "+")}`);
  };

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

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

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.3, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true })
      ])
    ).start();
  }, []);

  // Get User GPS & Weather
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setStartLocation("Permission Denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setMyLocation(location.coords);

      let address = await Location.reverseGeocodeAsync(location.coords);
      if (address.length > 0) {
        const city = address[0].city || address[0].region;
        setStartLocation(`${city} (Current Location)`);
      }

      fetchWeather(location.coords.latitude, location.coords.longitude, true);
    })();
  }, []);

  // Get Target Destination Weather
  useEffect(() => {
    const coords = PLACE_COORDINATES[targetPlace] || { lat: 32.2432, lon: 77.1892 };
    fetchWeather(coords.lat, coords.lon, false);
  }, [targetPlace]);

  const fetchWeather = async (lat, lon, isUser) => {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
      const data = await response.json();

      if (data && data.current_weather) {
        const weatherObj = {
          temp: data.current_weather.temperature,
          condition: getWeatherCondition(data.current_weather.weathercode)
        };
        if (isUser) setMyWeather(weatherObj);
        else setTargetWeather(weatherObj);
      }
    } catch (e) { console.log(e); }
  };

  const getWeatherCondition = (code) => {
    if (code <= 3) return "Clear";
    if (code <= 48) return "Cloudy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    return "Stormy";
  };

  const openMap = () => {
    const q = targetPlace.replace(" ", "+");
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`);
  };

  const handleVoiceAction = (action) => {
    if (action === 'GENERATE_PLAN') generatePlan('car');
    else if (action === 'GUARDIAN_MODE') setModalVisible(true);
    else if (action === 'SHOW_HOTELS') openHotels();

  };

  const handleBooking = (mode) => {
      let url = '';
      if (mode === 'car') url = 'https://m.uber.com/ul';
      if (mode === 'train') url = 'https://www.irctc.co.in/nget/train-search';
      if (mode === 'bus') url = 'https://www.redbus.in/';
      
      if (url) {
          Linking.openURL(url).catch(err => Alert.alert("Error", "Could not open booking app"));
      }
  };

  const generatePlan = (mode) => {


    if (!startLocation.trim()) { Alert.alert("Location Required", "Wait for GPS or Enter City..."); return; }
    setTripMode(mode);
    
    // ENHANCED ROUTING LOGIC
    let stops = [];
    const start = startLocation.split(',')[0].trim(); // e.g. "Jaipur"
    const end = targetPlace.split(',')[0].trim(); // e.g. "Manali"

    if (mode === 'car') {
        setItinerary([{
            id: '1', title: 'Start Journey', detail: `Maps from ${startLocation} to ${targetPlace}`, btnText: 'Start Navigation 🚀'
        }]);
        // Mock Route Data for Car
        return; 
    }

    // MOCK ROUTE GENERATION (Simulating Backend Logic)
    if (mode === 'comfort') {
        // BIO-ADAPTIVE LOGIC
        // 1. Check Sensors (Mock)
        const walkingHours = 4.2; 
        const heartRate = 110;
        
        Alert.alert(
            "Bio-Sync Active 🧬", 
            `Sensors detected ${walkingHours}hrs continuous walking & elevated Heart Rate (${heartRate}bpm).\n\nSwitching to "Comfort Route" (Flatter Path + Hydration Stop).`
        );

        stopsList = [
            { name: `${start} (Current Loc)`, type: 'start', time: 'Now' },
            { name: 'River-side Flat Path', type: 'stop', note: 'Avoids Uphill', time: '+10 min' },
            { name: 'Pine Cafe (Hydration)', type: 'rest', note: 'Bio-Break Recommended', time: '+25 min' },
            { name: 'Electric Cart Pickup', type: 'transfer', note: 'Save Energy', time: '+45 min' },
            { name: `${end} (Relaxed Arrival)`, type: 'end', time: '+1 hr' }
        ];

        setStopsList(stopsList);
        setItinerary([{
            id: '1', type: 'comfort', title: 'Bio-Adaptive Route', detail: 'Optimized for Low Physical Stress', btnText: 'Start Relaxed Nav 🧘'
        }]);
        return;
    }

    if (mode === 'train') {
        if (start.toLowerCase().includes('jaipur')) {
            // Jaipur -> Delhi -> (Change) -> Delhi -> Chandigarh -> ...
            stops = [
                { name: `${start} Junction`, type: 'start', time: '06:00 AM' },
                { name: 'Alwar', type: 'stop', time: '08:30 AM' },
                { name: 'Gurgaon', type: 'stop', time: '10:00 AM' },
                { name: 'New Delhi (TRANSFER REQUIRED)', type: 'transfer', note: 'Switch to Vande Bharat Exp', time: '11:30 AM' },
                { name: 'Ambala Cantt', type: 'stop', time: '02:00 PM' },
                { name: 'Chandigarh (End of Rail)', type: 'stop', time: '03:30 PM' },
                { name: 'Take Cab/Bus to Manali', type: 'transfer', note: 'Rail ends here', time: '04:00 PM' }
            ];
        } else {
            stops = [
                { name: `${start} Station`, type: 'start' },
                { name: 'Ambala Cantt', type: 'stop' },
                { name: 'Chandigarh', type: 'stop' },
                { name: `${end} (Nearby Station)`, type: 'end' }
            ];
        }
    } else if (mode === 'bus') {
        if (start.toLowerCase().includes('jaipur')) {
             // Jaipur -> Delhi ISBT -> Manali Volvo
             stops = [
                { name: `${start} Sindhi Camp`, type: 'start', time: '08:00 PM' },
                { name: 'Kotputli', type: 'stop', time: '10:00 PM' },
                { name: 'Delhi ISBT (Kashmere Gate)', type: 'transfer', note: 'CHANGE BUS: Switch to Himachal Volvo', time: '02:00 AM' },
                { name: 'Murthal (Dinner Stop)', type: 'stop', time: '03:30 AM' },
                { name: 'Chandigarh Sector 43', type: 'stop', time: '06:00 AM' },
                { name: 'Mandi', type: 'stop', time: '12:00 PM' },
                { name: `${end} Private Stand`, type: 'end', time: '04:00 PM' }
            ];
        } else {
            stops = [
                 { name: `${start} Bus Stand`, type: 'start' },
                 { name: 'Major Layover', type: 'stop' },
                 { name: `${end} Stand`, type: 'end' }
             ];
        }
    }

    // Save stops to state (we repurpose 'itinerary' state or add a new one, 
    // but here we are using the helper 'generatePlan' to set the mode, 
    // the UI will look at 'stopsList' which we will add to state now).
    setStopsList(stops);

    setItinerary([{
      id: '1',
      type: mode,
      title: 'Journey Route',
      detail: `${stops.length} Stops • Includes Transfers`,
      btnText: 'View Details'
    }]);
  };

  const startGuardianMode = () => {
    if (!guardianName) { Alert.alert("Missing Details", "Enter Guardian Name"); return; }
    setIsTracking(true);
    setModalVisible(false);
    const mapLink = myLocation ? `https://maps.google.com/?q=${myLocation.latitude},${myLocation.longitude}` : "Tracking...";
    Linking.openURL(`whatsapp://send?phone=91${guardianPhone}&text=🚨 SOS! Tracking Active. Last Location: ${mapLink}`);
  };

  return (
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
      <View style={styles.orb1} />
      <View style={styles.orb2} />
      <View style={styles.orb3} />

      <SafeAreaView style={{ flex: 1 }}>
        <Animated.View style={{ flex: 1, opacity: 1, transform: [{ translateY: slideAnim }] }}>
            {/* Header / Network Status */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
                  <Ionicons name="arrow-back" size={24} color={THEME.primary} />
              </TouchableOpacity>
              
              <View style={{ alignItems: 'center' }}>
                  <TouchableOpacity 
                    onLongPress={toggleNetwork} 
                    onPress={() => Alert.alert("Network Status 📶", isOffline ? "Offline Mode: Data is being buffered." : "System Online: Connected to Cloud.\n\n(Long Press to Simulate Dead Zone)")}
                    delayLongPress={800}
                    style={[styles.networkBadge, isOffline ? styles.networkOffline : styles.networkOnline]}
                  >
                      {isSyncing ? (
                          <View style={{flexDirection:'row', alignItems:'center', gap:5}}>
                               <Ionicons name="cloud-upload" size={14} color="#fff" /> 
                               <Text style={styles.networkText}>Syncing...</Text>
                          </View>
                      ) : (
                          isOffline ? (
                            <View style={{flexDirection:'row', alignItems:'center', gap:5}}>
                                <Ionicons name="cloud-offline" size={14} color="#fff" />
                                <Text style={styles.networkText}>Offline ({offlineQueue})</Text>
                            </View>
                          ) : (
                            <View style={{flexDirection:'row', alignItems:'center', gap:5}}>
                                <Ionicons name="wifi" size={14} color="#fff" />
                                <Text style={styles.networkText}>Online</Text>
                            </View>
                          )
                      )}
                  </TouchableOpacity>
                  <Text style={styles.headerTitle}>{targetPlace}</Text>
              </View>

              <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('SmartJacket')}>
                  <Ionicons name="settings-outline" size={24} color={THEME.primary} />
              </TouchableOpacity>
            </View>

            {/* Offline Data Warning Banner (Only when queue is large) */}
            {offlineQueue > 0 && (
                 <View style={styles.offlineBanner}>
                    <Text style={styles.offlineBannerText}>💾 {offlineQueue} Data Points Buffered (Store-and-Forward Active)</Text>
                 </View>
            )}

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

            {/* Live Map Card */}
            <TouchableOpacity activeOpacity={0.9} onPress={openMap}>
              <LinearGradient
                colors={['rgba(0, 245, 255, 0.15)', 'rgba(131, 56, 236, 0.15)']}
                style={styles.mapCard}
              >
                <ImageBackground
                  source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop' }}
                  style={styles.mapImage}
                  imageStyle={{ borderRadius: 20 }}
                >
                  <View style={styles.mapOverlay} />
                  <View style={styles.mapCenterContent}>
                    <Ionicons name="navigate-circle" size={60} color={THEME.primary} />
                    <Text style={styles.mapText}>Tap to Open Navigation</Text>
                  </View>
                </ImageBackground>
              </LinearGradient>
            </TouchableOpacity>

            {/* Weather Comparison + Best Way Button */}
            <View style={styles.weatherRow}>
              <LinearGradient
                colors={['rgba(0, 245, 255, 0.1)', 'rgba(131, 56, 236, 0.1)']}
                style={styles.weatherCard}
              >
                <MaterialCommunityIcons name="home-map-marker" size={24} color={THEME.primary} />
                <Text style={styles.weatherLabel}>Your Location</Text>
                <Text style={styles.weatherTemp}>{myWeather.temp}°C</Text>
                <Text style={styles.weatherCondition}>{myWeather.condition}</Text>
              </LinearGradient>

              {/* Destination Weather with 'Best Way' Action */}
              <LinearGradient
                colors={['rgba(255, 214, 10, 0.1)', 'rgba(255, 136, 0, 0.1)']}
                style={styles.weatherCard}
              >
                <Ionicons name="location" size={24} color={THEME.gold} />
                <Text style={styles.weatherLabel}>Destination</Text>
                <Text style={[styles.weatherTemp, { color: THEME.gold }]}>{targetWeather.temp}°C</Text>
                
                {/* 'Best Way' Button integrated here to save space */}
                <TouchableOpacity 
                    onPress={() => setEcoModalVisible(true)}
                    style={styles.bestWayBtn}
                >
                    <LinearGradient colors={['#22c55e', '#16a34a']} style={styles.bestWayGradient}>
                        <FontAwesome5 name="leaf" size={10} color="#fff" />
                        <Text style={styles.bestWayText}>Best Way? 🌱</Text>
                    </LinearGradient>
                </TouchableOpacity>
              </LinearGradient>
            </View>

            {/* Quick Actions & Local Lens */}
            <View style={styles.section}>
              <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:15}}>
                  <Text style={styles.sectionTitle}>Quick Actions</Text>
                  
                  {/* LOCAL LENS TOGGLE */}
                  <TouchableOpacity onPress={toggleLocalLens} style={[styles.lensToggle, isLocalLens && styles.lensActive]}>
                       <LinearGradient 
                           colors={isLocalLens ? ['#d97706', '#b45309'] : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']} 
                           style={styles.lensGradient}
                       >
                           <MaterialCommunityIcons name="sunglasses" size={16} color={isLocalLens?'#fff':THEME.textDim} />
                           <Text style={[styles.lensText, isLocalLens && {color:'#fff', fontWeight:'bold'}]}>
                               {isLocalLens ? 'Local Lens ON' : 'Local Lens OFF'}
                           </Text>
                       </LinearGradient>
                  </TouchableOpacity>
              </View>

              {/* HIDDEN GEM CARD (Local Lens Active) */}
              {isLocalLens && (
                  <Animated.View style={[styles.hiddenGemCard, {opacity: fadeAnim}]}>
                      <LinearGradient colors={['rgba(251, 191, 36, 0.15)', 'rgba(245, 158, 11, 0.05)']} style={styles.hiddenGemGradient}>
                          <View style={styles.gemHeader}>
                              <Text style={styles.gemTitle}>💎 Hidden Gem Detected</Text>
                              <View style={styles.gemScore}>
                                  <Text style={styles.gemScoreText}>98% Local</Text>
                              </View>
                          </View>
                          <Text style={styles.gemName}>"Grandma's Hilltop Kitchen"</Text>
                          <Text style={styles.gemDesc}>Movement Analysis: Visitors stay avg 2.5hrs. High repeat visits from residents. Low random camera movement.</Text>
                      </LinearGradient>
                  </Animated.View>
              )}

              <View style={styles.actionsGrid}>
                {/* Dynamic Hotel/Homestay Action */}
                <TouchableOpacity onPress={openHotels} style={styles.actionButton}>
                  <LinearGradient colors={isLocalLens ? ['rgba(251, 191, 36, 0.2)', 'rgba(245, 158, 11, 0.2)'] : ['rgba(34, 197, 94, 0.15)', 'rgba(22, 163, 74, 0.15)']} style={styles.actionGradient}>
                    <FontAwesome5 name={isLocalLens?"home":"hotel"} size={22} color={isLocalLens?"#fbbf24":"#22c55e"} />
                    <Text style={styles.actionText}>{isLocalLens ? "Homestays" : "Hotels"}</Text>
                  </LinearGradient>
                </TouchableOpacity>

                {/* Dynamic Transport Action */}
                <TouchableOpacity onPress={openTransport} style={styles.actionButton}>
                  <LinearGradient colors={isLocalLens ? ['rgba(234, 88, 12, 0.2)', 'rgba(194, 65, 12, 0.2)'] : ['rgba(168, 85, 247, 0.15)', 'rgba(139, 92, 246, 0.15)']} style={styles.actionGradient}>
                    <FontAwesome5 name={isLocalLens?"shuttle-van":"taxi"} size={20} color={isLocalLens?"#ea580c":THEME.accent} />
                    <Text style={styles.actionText}>{isLocalLens ? "Shared Jeep" : "Uber"}</Text>
                  </LinearGradient>
                </TouchableOpacity>

                {/* Dynamic Food Action */}
                <TouchableOpacity onPress={openFood} style={styles.actionButton}>
                  <LinearGradient colors={isLocalLens ? ['rgba(217, 119, 6, 0.2)', 'rgba(180, 83, 9, 0.2)'] : ['rgba(255, 214, 10, 0.15)', 'rgba(255, 136, 0, 0.15)']} style={styles.actionGradient}>
                    <MaterialIcons name={isLocalLens?"soup-kitchen":"restaurant"} size={24} color={isLocalLens?"#d97706":THEME.gold} />
                    <Text style={styles.actionText}>{isLocalLens ? "Local Dhabas" : "Food"}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>

            {/* Route Planning */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Plan Your Route</Text>
              
              {/* GPS Input */}
              <LinearGradient
                colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']}
                style={styles.inputCard}
              >
                <MaterialIcons name="my-location" size={20} color={THEME.primary} />
                <TextInput
                  style={styles.input}
                  placeholder="Locating GPS..."
                  placeholderTextColor={THEME.textDim}
                  value={startLocation}
                  onChangeText={setStartLocation}
                />
                {myLocation && <Ionicons name="checkmark-circle" size={20} color={THEME.primary} />}
              </LinearGradient>

              {/* Transport Mode - FIXED LAYOUT Spacing */}
              <View style={styles.transportGrid}>
                {[
                  { id: 'car', icon: 'car', label: 'Car' },
                  { id: 'train', icon: 'train', label: 'Train' },
                  { id: 'bus', icon: 'bus', label: 'Bus' },
                  { id: 'comfort', icon: 'heartbeat', label: 'Bio-Sync' } // New Button
                ].map((m) => (
                  <TouchableOpacity
                    key={m.id}
                    onPress={() => generatePlan(m.id)}
                    style={styles.transportCard} // Uses flex:1 to distribute evenly
                  >
                    <LinearGradient
                      colors={tripMode === m.id 
                        ? (m.id === 'comfort' ? ['#06b6d4', '#0891b2'] : [THEME.primary, THEME.accent])
                        : [THEME.card, 'rgba(255, 255, 255, 0.02)']
                      }
                      style={[styles.transportGradient, tripMode === m.id && { borderColor: m.id==='comfort'?'#22d3ee':THEME.primary }]}
                    >
                      <View style={{ height: 40, justifyContent:'center' }}>
                         <FontAwesome5 
                            name={m.icon} 
                            size={20} 
                            color={tripMode === m.id ? '#fff' : THEME.textDim} 
                         />
                      </View>
                      <Text style={[
                        styles.transportLabel,
                        tripMode === m.id && { color: '#fff', fontWeight: 'bold' }
                      ]}>
                        {m.label}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            
              {/* Dynamic Route Display INSIDE section for better grouping */}
              {tripMode === 'car' && (
                  <View style={styles.dynamicRouteContainer}>
                    <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.3)']} style={styles.transportDetailBox}>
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
                          <Ionicons name="navigate-circle" size={40} color={THEME.primary} />
                          <Text style={{color:'rgba(255,255,255,0.6)', fontSize:12, marginTop:5}}>Navigation Preview</Text>
                      </View>
                    </LinearGradient>

                    {/* Start Journey Button */}
                    <View style={{flexDirection:'row', gap:10, marginTop: 20}}>
                        <TouchableOpacity onPress={openMap} style={[styles.navButton, { flex:1 }]}>
                            <LinearGradient colors={[THEME.primary, THEME.accent]} style={[styles.navGradient, { alignItems: 'center', paddingVertical: 15, borderRadius: 12 }]}>
                            <Text style={[styles.navText, { fontSize: 14 }]}>Start Nav 🚀</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                        
                        {/* Booking Button Car */}
                        <TouchableOpacity onPress={() => handleBooking('car')} style={[styles.navButton, { flex:1 }]}>
                            <LinearGradient colors={['#000', '#333']} style={[styles.navGradient, { alignItems: 'center', paddingVertical: 15, borderRadius: 12, borderWidth:1, borderColor:'rgba(255,255,255,0.2)' }]}>
                            <Text style={[styles.navText, { fontSize: 14, color:'#fff' }]}>Book Uber �</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                  </View>
              )}

              {(tripMode === 'train' || tripMode === 'bus' || tripMode === 'comfort') && (
                  <View style={styles.dynamicRouteContainer}>
                    <LinearGradient 
                        colors={
                            tripMode === 'comfort' ? ['rgba(6, 182, 212, 0.15)', 'rgba(8, 145, 178, 0.05)'] :
                            tripMode === 'train' ? ['rgba(255, 214, 10, 0.1)', 'rgba(255, 136, 0, 0.05)'] : 
                            ['rgba(131, 56, 236, 0.1)', 'rgba(255, 0, 110, 0.05)']
                        } 
                        style={[styles.transportDetailBox, tripMode==='comfort' && {borderColor: '#22d3ee'}]}
                    >
                        <Text style={styles.detailTitle}>
                            {tripMode === 'comfort' ? 'Bio-Adaptive Plan 🧬' : (tripMode === 'train' ? 'Train Route & Transfers' : 'Bus Route & Transfers')}
                        </Text>
                        <View style={styles.timelineContainer}>
                            {stopsList.map((stop, index) => {
                                const isTransfer = stop.type === 'transfer';
                                const isRest = stop.type === 'rest';
                                return (
                                  <View key={index} style={styles.timelineItem}>
                                      {/* Line connection */}
                                      {index < stopsList.length - 1 && <View style={[styles.timelineLine, { borderColor: isTransfer ? THEME.secondary : (isRest ? '#22d3ee' : 'rgba(255,255,255,0.1)'), borderStyle: isTransfer || isRest ? 'dashed' : 'solid' }]} />}
                                      
                                      {/* Dot */}
                                      <View style={[
                                          styles.timelineDot, 
                                          { 
                                              backgroundColor: isTransfer ? THEME.secondary : (isRest?'#22d3ee':(index === 0 || index === stopsList.length - 1 ? THEME.primary : 'rgba(255,255,255,0.3)')),
                                              width: (isTransfer||isRest) ? 14 : 10,
                                              height: (isTransfer||isRest) ? 14 : 10,
                                              borderRadius: (isTransfer||isRest) ? 7 : 5,
                                              marginLeft: (isTransfer||isRest) ? -2 : 0
                                          }
                                      ]} />
                                      
                                      {/* Text */}
                                      <View style={{ flex: 1 }}>
                                          <Text style={[
                                              styles.timelineText, 
                                              { 
                                                  fontWeight: isTransfer || isRest || index===0 || index===stopsList.length-1 ? 'bold' : 'normal', 
                                                  color: isTransfer ? THEME.secondary : (isRest?'#22d3ee':(index===0 || index===stopsList.length-1 ? '#fff' : 'rgba(255,255,255,0.6)')) 
                                              }
                                          ]}>
                                              {stop.name}
                                          </Text>
                                          {stop.note && <Text style={{ fontSize: 11, color: isRest?'#06b6d4':'#ff8800', marginTop: 4, fontWeight:'bold', backgroundColor: isRest?'rgba(6, 182, 212, 0.15)':'rgba(255, 136, 0, 0.1)', alignSelf:'flex-start', paddingHorizontal:6, paddingVertical:2, borderRadius:4 }}>{isRest?'☕':'⚠️'} {stop.note}</Text>}
                                          {stop.time && <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{stop.time}</Text>}
                                      </View>
                                  </View>
                                );
                            })}
                        </View>
                        
                        {/* BOOKING BUTTON FOR TRAIN/BUS ONLY */}
                        {(tripMode === 'train' || tripMode === 'bus') && (
                            <TouchableOpacity 
                                onPress={() => handleBooking(tripMode)} 
                                style={{ marginTop: 20, borderRadius: 12, overflow: 'hidden' }}
                            >
                                <LinearGradient 
                                    colors={tripMode === 'train' ? ['#d32f2f', '#b71c1c'] : ['#eab308', '#ca8a04']}
                                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, gap: 10 }}
                                >
                                    <FontAwesome5 name="ticket-alt" size={16} color="#fff" />
                                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 14 }}>
                                        {tripMode === 'train' ? 'Book on IRCTC' : 'Book on RedBus'}
                                    </Text>
                                    <MaterialCommunityIcons name="open-in-new" size={16} color="rgba(255,255,255,0.7)" />
                                </LinearGradient>
                            </TouchableOpacity>
                        )}

                    </LinearGradient>
                  </View>
              )}
            </View>

            <View style={{ height: 120 }} />
          </ScrollView>

          {/* Guardian Mode Button */}
          {!isTracking && (
            <View style={styles.footer}>
              <TouchableOpacity onPress={() => setModalVisible(true)} activeOpacity={0.9}>
                <LinearGradient
                  colors={[THEME.secondary, '#ff8800']}
                  style={styles.guardianButton}
                >
                  <MaterialCommunityIcons name="shield-alert" size={24} color="#000" />
                  <Text style={styles.guardianText}>Activate Guardian Mode 🛡️</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}

          {/* Modal */}
          <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalOverlay}>
              <LinearGradient
                colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']}
                style={styles.modalView}
              >
                <Text style={styles.modalTitle}>🛡️ Guardian Setup</Text>
                <Text style={styles.modalSubtitle}>Emergency contact for safety tracking</Text>
                
                <TextInput 
                  style={styles.modalInput} 
                  placeholder="Guardian Name" 
                  placeholderTextColor={THEME.textDim}
                  value={guardianName} 
                  onChangeText={setGuardianName} 
                />
                <TextInput 
                  style={styles.modalInput} 
                  placeholder="Phone (10 digits)" 
                  placeholderTextColor={THEME.textDim}
                  keyboardType="phone-pad" 
                  value={guardianPhone} 
                  onChangeText={setGuardianPhone} 
                />
                
                <View style={styles.modalActions}>
                  <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalCancelBtn}>
                    <Text style={{ color: THEME.textDim }}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={startGuardianMode} style={styles.modalConfirmBtn}>
                    <LinearGradient colors={[THEME.primary, THEME.accent]} style={styles.confirmGradient}>
                      <Text style={styles.confirmText}>START TRACKING</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </View>
          </Modal>

          {/* Eco Quest Modal - High Contrast Green Theme */}
          <Modal animationType="slide" transparent={true} visible={ecoModalVisible} onRequestClose={() => setEcoModalVisible(false)}>
            <View style={styles.modalOverlay}>
               <View style={styles.modalView}>
                    <LinearGradient 
                        colors={['rgba(34, 197, 94, 0.95)', 'rgba(21, 128, 61, 1)']} // High Contrast Green
                        start={{x:0, y:0}} end={{x:1, y:1}}
                        style={{ borderRadius: 24, padding: 25 }}
                    >
                         <View style={styles.ecoHeader}>
                            <View style={styles.ecoBadge}>
                                <FontAwesome5 name="leaf" size={14} color="#fff" />
                                <Text style={styles.ecoBadgeText}>ECO-DISCOVERY ACTIVE</Text>
                            </View>
                            <TouchableOpacity onPress={() => setEcoModalVisible(false)}>
                                <Ionicons name="close-circle" size={28} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.questTitle}>⚠️ Main Point Bottleneck Detected</Text>
                        <Text style={styles.questDesc}>
                            "Mall Road" is currently overcrowded. You'll be stuck in a queue for 45 mins.
                        </Text>

                        <View style={styles.alternativeOffer}>
                            <View style={styles.offerContent}>
                                <Text style={styles.offerTitle}>✨ Discovery Path Unlocked</Text>
                                <Text style={styles.offerDetail}>Take the "Old Manali Forest Trail" instead.</Text>
                                <View style={styles.benefitRow}>
                                    <Ionicons name="volume-mute" size={14} color="#ccfbf1" />
                                    <Text style={styles.benefitText}>Zero Noise</Text>
                                    <View style={{width:10}} />
                                    <Ionicons name="camera" size={14} color="#ccfbf1" />
                                    <Text style={styles.benefitText}>Better Views</Text>
                                </View>
                            </View>
                            <View style={styles.rewardBox}>
                                <Text style={styles.rewardPoints}>+500</Text>
                                <Text style={styles.rewardLabel}>Karma Pts</Text>
                            </View>
                        </View>

                        <TouchableOpacity 
                            style={styles.acceptQuestBtn}
                            onPress={() => {
                                setEcoModalVisible(false);
                                Alert.alert("Quest Accepted! 🌿", "Route Updated to: Old Manali Forest Trail.\n\n+500 Points added to your Profile!");
                            }}
                        >
                            <Text style={styles.acceptBtnText}>ACCEPT QUEST & REROUTE</Text>
                            <MaterialCommunityIcons name="arrow-right-circle" size={20} color="#15803d" />
                        </TouchableOpacity>
                    </LinearGradient>
               </View>
            </View>
          </Modal>

          <VoiceAssistant onAction={handleVoiceAction} />
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 50 },

  // Orbs
  orb1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.06)',
    top: -100,
    right: -100,
  },
  orb2: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 0, 110, 0.05)',
    bottom: 200,
    left: -70,
  },
  orb3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(131, 56, 236, 0.04)',
    top: '40%',
    right: -40,
  },

  // Header
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 12,
    color: THEME.textDim,
  },

  // Input Field Styles (Fixed Visibility)
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: '#ffffff', // Ensures text is white
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '500', 
  },

  // Network Status
  networkBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  networkOnline: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    borderColor: '#22c55e',
  },
  networkOffline: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderColor: '#ef4444',
  },
  networkText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  offlineBanner: {
    marginHorizontal: 20,
    backgroundColor: '#3b0764',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#a855f7',
    alignItems: 'center',
  },
  offlineBannerText: {
    color: '#e9d5ff',
    fontWeight: 'bold',
    fontSize: 12,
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
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 0, 110, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.secondary,
  },
  liveText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: THEME.secondary,
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },

  // Map Card
  mapCard: {
    height: 200,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  mapImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 24,
  },
  mapCenterContent: {
    alignItems: 'center',
  },
  mapText: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 10,
    fontSize: 14,
  },

  // Weather
  weatherRow: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  weatherCard: {
    flex: 1,
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.cardBorder,
  },
  weatherLabel: {
    fontSize: 10,
    color: THEME.textDim,
    marginTop: 8,
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  weatherTemp: {
    fontSize: 28,
    fontWeight: 'bold',
    color: THEME.primary,
  },
  weatherCondition: {
    fontSize: 11,
    color: THEME.textDim,
    marginTop: 2,
  },

  // Sections
  section: {
    marginBottom: 35, // Increased spacing
    backgroundColor: 'rgba(255,255,255,0.02)', // Subtle section bg
    borderRadius: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.03)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textShadowColor: THEME.primary,
    textShadowRadius: 10,
    letterSpacing: 0.5,
  },

  // Actions
  actionsGrid: {
    flexDirection: 'row',
    gap: 15,
  },
  actionButton: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18,
  },
  
  // Transport Grid
  transportGrid: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 10,
  },

  // TRANSPORT DETAILS STYLES (Refined)
  dynamicRouteContainer: {
      marginTop: 25,
      animationDuration: '500ms',
  },
  transportDetailBox: {
      padding: 20,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: THEME.primary, // Highlight border
      backgroundColor: 'rgba(0,0,0,0.3)', // Darker background for contrast
      shadowColor: THEME.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowRadius: 10,
      shadowOpacity: 0.2,
  },
  detailTitle: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 18,
      marginBottom: 10,
      borderBottomWidth:1,
      borderBottomColor: 'rgba(255,255,255,0.1)',
      paddingBottom: 10,
  },
  detailSub: {
      color: 'rgba(255,255,255,0.7)',
      fontSize: 13,
  },
  // Timeline Refinements
  timelineContainer: {
      marginTop: 20,
      paddingLeft: 5,
  },
  timelineItem: {
      flexDirection: 'row',
      alignItems: 'flex-start', // Align fast top/start
      marginBottom: 25,
      position: 'relative',
      minHeight: 40,
  },
  timelineDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: 15,
      marginTop: 4, // Align with text cap height
      zIndex: 10,
  },
  timelineLine: {
      position: 'absolute',
      left: 5, // Center of 12px dot
      top: 16,
      bottom: -30,
      width: 2,
      backgroundColor: 'rgba(255,255,255,0.15)',
      zIndex: 1,
  },
  timelineText: {
      fontSize: 15,
      lineHeight: 20,
  }, 
  // ECO QUEST STYLES
  ecoQuestCard: {
      padding: 20,
      borderRadius: 24,
      position: 'relative',
      overflow: 'hidden',
      shadowColor: '#22c55e',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.4,
      shadowRadius: 20,
      elevation: 10,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.2)',
  },
  ecoHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
  },
  ecoBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
  },
  ecoBadgeText: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 10,
      letterSpacing: 0.5,
  },
  liveCrowdBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 4,
      backgroundColor: 'rgba(0,0,0,0.3)',
      borderRadius: 12,
  },
  pulsingDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#ef4444',
  },
  liveCrowdText: {
      color: '#fff',
      fontSize: 10,
      fontWeight: 'bold',
  },
  questTitle: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 5,
  },
  questDesc: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: 13,
      marginBottom: 20,
      lineHeight: 18,
  },
  alternativeOffer: {
      flexDirection: 'row',
      backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: 16,
      padding: 15,
      alignItems: 'center',
      marginBottom: 15,
  },
  offerContent: {
      flex: 1,
  },
  offerTitle: {
      color: '#fff',
      fontWeight: 'bold',
      fontSize: 14,
      marginBottom: 2,
  },
  offerDetail: {
      color: '#f0fdf4',
      fontSize: 12,
      marginBottom: 6,
  },
  benefitRow: {
      flexDirection: 'row',
      alignItems: 'center',
  },
  benefitText: {
      color: '#ccfbf1',
      fontSize: 10,
      marginLeft: 4,
  },
  rewardBox: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
      paddingHorizontal: 15,
      paddingVertical: 10,
      borderRadius: 12,
      marginLeft: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
  },
  rewardPoints: {
      color: '#15803d',
      fontWeight: '900',
      fontSize: 18,
  },
  rewardLabel: {
      color: '#15803d',
      fontSize: 8,
      fontWeight: 'bold',
      textTransform: 'uppercase',
  },
  acceptQuestBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
      paddingVertical: 14,
      borderRadius: 16,
      gap: 8,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
  },
  acceptBtnText: {
      color: '#15803d',
      fontWeight: 'bold',
      fontSize: 13,
      letterSpacing: 0.5,
  },
  // Map Placeholder
  mapPreviewPlaceholder: {
      height: 120,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      marginTop: 20,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderStyle: 'dashed',
  },

  // Best Way Button
  bestWayBtn: {
      marginTop: 5,
      alignSelf: 'flex-start',
      borderRadius: 12,
      overflow: 'hidden',
  },
  bestWayGradient: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      paddingVertical: 5,
      gap: 5,
  },
  bestWayText: {
      color: '#fff',
      fontSize: 10,
      fontWeight: 'bold',
  },
  
  // Transport
  transportGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  transportCard: {
    flex: 1, // Ensures they take equal space
    height: 90, // Fixed height to prevent collapse
    borderRadius: 16,
    overflow: 'hidden',
  },
  transportGradient: {
    flex: 1, // important for filling the card height
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.cardBorder,
  },
  transportLabel: {
    color: THEME.textDim,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  
  // LOCAL LENS STYLES
  lensToggle: {
      borderRadius: 20,
      overflow: 'hidden',
  },
  lensGradient: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      gap: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)',
  },
  lensActive: {
      borderColor: '#d97706',
  },
  lensText: {
      fontSize: 12,
      color: THEME.textDim,
  },
  hiddenGemCard: {
      marginBottom: 15,
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#fbbf24',
  },
  hiddenGemGradient: {
      padding: 15,
  },
  gemHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 5,
  },
  gemTitle: {
      color: '#fbbf24', // Amber
      fontWeight: 'bold',
      fontSize: 14,
  },
  gemScore: {
      backgroundColor: '#fbbf24',
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 8,
  },
  gemScoreText: {
      color: '#000',
      fontSize: 10,
      fontWeight: 'bold',
  },
  gemName: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
  },
  gemDesc: {
      color: 'rgba(255,255,255,0.7)',
      fontSize: 12,
      fontStyle: 'italic',
  },
});