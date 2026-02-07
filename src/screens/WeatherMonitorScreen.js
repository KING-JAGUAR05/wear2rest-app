import React, { useState, useEffect, useRef, createElement } from 'react'; 
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, Alert, ScrollView, Platform, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import { LinearGradient } from 'expo-linear-gradient'; // Still needed for internal gradients


const THEME = {
  bg: '#0a0e27',
  primary: '#00f5ff',
  secondary: '#ff006e',
  accent: '#8338ec',
  gold: '#ffd60a',
  text: '#ffffff',
  success: '#00ff9d',
};

// ----------------------------------------------------
// 🚀 NATIVE WEB CAMERA (Nuclear Option for Web)
// ----------------------------------------------------
const NativeWebCamera = ({ onMountError }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        let stream = null;
        const startCamera = async () => {
            try {
                console.log("Attempting to access native web camera...");
                stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { facingMode: 'user' }, 
                    audio: false 
                });
                
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    console.log("Stream assigned to video element");
                }
            } catch (err) {
                console.error("Native Camera Error:", err);
                if (onMountError) onMountError(err);
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    // Directly render HTML5 video element
    return createElement('video', {
        ref: videoRef,
        autoPlay: true,
        playsInline: true,
        muted: true,
        style: { 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            transform: 'scaleX(-1)', // Mirror effect for user cam
            borderRadius: '24px' // Match container radius
        }
    });
};

const WeatherMonitorScreen = ({ navigation, route }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraActive, setCameraActive] = useState(true);
  const [isScanning, setIsScanning] = useState(false);
  
  // Weather State
  const [weatherData, setWeatherData] = useState(null);
  
  // Historic State
  const [mode, setMode] = useState('weather'); // 'weather' | 'historic'
  const [landmarkData, setLandmarkData] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [userFeeling, setUserFeeling] = useState('');
  const [aiAdvice, setAiAdvice] = useState('');
  const [location, setLocation] = useState(null);
  const [facing, setFacing] = useState('back'); // Default to back for scanning world 
  const [mountError, setMountError] = useState(null);
  const [virtualMode, setVirtualMode] = useState(false);
  const cameraRef = useRef(null);

  // Language State
  const [language, setLanguage] = useState('en'); // 'en' | 'hi'
  const [isListVisible, setIsListVisible] = useState(false);

  useEffect(() => {
    (async () => {
      // Location
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    })();
  }, []);

  if (!permission && !virtualMode) {
    return <View style={[styles.container, styles.center]}><ActivityIndicator size="large" color={THEME.primary} /></View>;
  }

  const activateVirtualMode = () => {
      setVirtualMode(true);
      setCameraActive(true); 
      setMountError(null);
  };

  const renderPermissionDenied = () => (
    <View style={styles.container}>
      <LinearGradient colors={['#0a0e27', '#1a1f3a']} style={StyleSheet.absoluteFill} />
      <View style={styles.center}>
        <Ionicons name="camera-off" size={60} color="rgba(255,255,255,0.5)" />
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 20, fontSize: 18 }}>Camera Access Required</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={activateVirtualMode} style={[styles.button, { marginTop: 10, backgroundColor: 'rgba(255,255,255,0.1)' }]}>
          <Text style={[styles.buttonText, { color: 'white' }]}>Use Virtual Scanner</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // On Web, if permission is unknown, we might just try rendering the NativeWebCamera anyway
  // to force the browser prompt.
  if (!permission?.granted && Platform.OS !== 'web' && !virtualMode) {
    return renderPermissionDenied();
  }

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'user' : 'back'));
  };

  // --- Handlers ---

  // ... (keep existing effects)

  const toggleLanguage = () => {
      const newLang = language === 'en' ? 'hi' : 'en';
      setLanguage(newLang);
      // If currently speaking or showing data, update text/speech
      if (landmarkData) {
          Speech.stop();
          const textToSpeak = newLang === 'en' ? landmarkData.history : landmarkData.history_hi;
          if (isSpeaking) {
             speakHistory(textToSpeak, newLang);
          }
      }
  };

  const handleScan = async () => {
    if (mode === 'weather') {
        handleScanWeather();
    } else {
        handleScanHistoric();
    }
  };

  const handleScanWeather = async () => {
      setIsScanning(true);
      // Simulate scanning delay
      setTimeout(() => {
          const place = route.params?.place;
          // In a real app, this would fetch live weather for 'place.coordinates'
          // For now, we generate realistic mock data
          setWeatherData({
              condition: "Partly Cloudy", // You could randomize this
              temp: Math.floor(Math.random() * (30 - 15) + 15), // Random temp 15-30
              humidity: Math.floor(Math.random() * (80 - 40) + 40) + "%",
              wind: Math.floor(Math.random() * (20 - 5) + 5) + " km/h",
              location: place?.title || "Unknown Location"
          });
          setIsScanning(false);
          setCameraActive(false);
      }, 2000);
  };

  const handleScanHistoric = async (specificPlace = null) => {
    setIsScanning(true);
    // If specificPlace is passed (from list), use it immediately without delay
    const delay = specificPlace ? 500 : 2500;


    setTimeout(async () => {
        const place = route.params?.place;
        let selectedLandmark = null;

        // Safety check for place
        const locationTitle = place?.title || "Unknown Location";

        if (specificPlace) {
             selectedLandmark = {
                name: specificPlace.name || "Unknown Monument",
                location: locationTitle,
                era: "Historical Landmark", 
                history: specificPlace.desc || "No description available.",
                history_hi: specificPlace.desc_hi || specificPlace.desc || "कोई विवरण उपलब्ध नहीं है।", // Fallback
                audioUrl: "mock-audio-url"
            };
        } else if (place && place.historical_places && place.historical_places.length > 0) {
            // Pick a random historical place from the current location
            const randomIndex = Math.floor(Math.random() * place.historical_places.length);
            const spot = place.historical_places[randomIndex];
            
            selectedLandmark = {
                name: spot.name,
                location: locationTitle,
                era: "Historical Landmark", 
                history: spot.desc,
                history_hi: spot.desc_hi || spot.desc, // Fallback
                audioUrl: "mock-audio-url"
            };
        } else {
             // Fallback
             selectedLandmark = {
                name: "Taj Mahal",
                location: "Agra, India",
                era: "1632 - 1653",
                history: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra.",
                history_hi: "ताज महल आगरा में यमुना नदी के दाहिने किनारे पर एक हाथीदांत-सफेद संगमरमर का मकबरा है।",
                audioUrl: "mock-audio-url" 
            };

        }

        setLandmarkData(selectedLandmark);
        setIsScanning(false);
        setCameraActive(false);
        setIsListVisible(false); // Close modal if open
        
        if (selectedLandmark) {
             const text = language === 'en' ? selectedLandmark.history : selectedLandmark.history_hi;
             speakHistory(text, language);
        }
    }, delay); 
  };

  const toggleSpeaking = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
    } else if (landmarkData) {
      // Use current language for speech
      const text = language === 'en' ? landmarkData.history : landmarkData.history_hi;
      speakHistory(text, language);
    }
  };


  const speakHistory = (text, lang = 'en') => {
    if (!text || typeof text !== 'string') return; // Safety check

    Speech.stop();
    setIsSpeaking(true);
    const langCode = lang === 'hi' ? 'hi-IN' : 'en-US';
    Speech.speak(text, { 
        rate: 0.85, 
        pitch: 1.0, 
        language: langCode,
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false)
    });
  };


  
  const generateAdvice = async () => {
    if (!weatherData) return;
    
    // Simple mock logic tailored to user input
    let advice = "The weather looks good for travel.";
    
    if (weatherData.temp > 28) {
        advice = "It's quite hot today. Stay hydrated and wear breathable fabrics.";
    } else if (weatherData.temp < 18) {
       advice = "It's a bit chilly. I recommend carrying a light jacket.";
    } else {
       advice = "The temperature is very comfortable for outdoor activities.";
    }

    if (userFeeling) {
        if (userFeeling.toLowerCase().includes('cold')) {
            advice += " Since you mentioned feeling cold, consider a warm layer.";
        } else if (userFeeling.toLowerCase().includes('tired')) {
            advice += " Since you're tired, maybe plan a relaxing indoor activity first.";
        }
    }

    const finalAdvice = `${advice} Enjoy your trip!`;
    setAiAdvice(finalAdvice);
    speakAdvice(finalAdvice);
  };

  const speakAdvice = (text) => {
    Speech.stop();
    Speech.speak(text, { rate: 0.9, pitch: 1.0 });
  };


  const handleContinue = () => {
    Speech.stop();
    navigation.navigate('Packing', {
      weather: weatherData,
      landmark: landmarkData,
      location: location,
      mode: mode
    });
  };


  const resetScanner = () => {
      setCameraActive(true);
      setWeatherData(null);
      setLandmarkData(null);
      Speech.stop();
      setIsSpeaking(false);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0a0e27', '#1a1f3a']} style={StyleSheet.absoluteFill} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
            {mode === 'weather' ? 'Weather Monitor AI' : 'Historic Scanner AI'}
        </Text>
        
        <View style={{ flexDirection: 'row', gap: 10 }}>
            {mode === 'historic' && (
                <TouchableOpacity onPress={toggleLanguage} style={[styles.backButton, { backgroundColor: language === 'hi' ? THEME.secondary : 'rgba(255,255,255,0.1)' }]}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>{language === 'hi' ? 'HI' : 'EN'}</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity onPress={toggleCameraFacing} style={styles.backButton}>
            <Ionicons name="camera-reverse" size={24} color="#fff" />
            </TouchableOpacity>
        </View>
      </View>

      {/* Mode Toggle */}
      <View style={styles.modeToggleContainer}>
          <TouchableOpacity 
            style={[styles.modeButton, mode === 'weather' && styles.modeButtonActive]}
            onPress={() => { setMode('weather'); resetScanner(); }}
          >
              <MaterialCommunityIcons name="weather-partly-cloudy" size={20} color={mode === 'weather' ? '#000' : '#fff'} />
              <Text style={[styles.modeText, mode === 'weather' && styles.modeTextActive]}>Weather</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.modeButton, mode === 'historic' && styles.modeButtonActive]}
            onPress={() => { setMode('historic'); resetScanner(); }}
          >
              <MaterialIcons name="museum" size={20} color={mode === 'historic' ? '#000' : '#fff'} />
              <Text style={[styles.modeText, mode === 'historic' && styles.modeTextActive]}>Historic</Text>
          </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Camera Section */}
        <View style={styles.cameraContainer}>
          {cameraActive && !weatherData && !landmarkData ? (
             <View style={{ width: '100%', height: '100%', position: 'relative', backgroundColor: '#111', overflow: 'hidden' }}>
                
                {/* 1. Platform Specific Camera */}
                {!virtualMode && (
                    Platform.OS === 'web' ? (
                        /* Direct HTML5 Video for Web */
                        <NativeWebCamera onMountError={(e) => setMountError(e.message)} />
                    ) : (
                        /* Standard Expo Camera for Mobile */
                        <CameraView 
                            style={{ width: '100%', height: '100%' }} 
                            ref={cameraRef} 
                            facing={facing}
                            onMountError={(e) => setMountError(e.message)}
                        />
                    )
                )}

                {/* 2. Virtual Camera Overlay */}
                {(virtualMode || mountError) && (
                    <View style={StyleSheet.absoluteFill}>
                         <LinearGradient colors={mode === 'weather' ? ['#4facfe', '#00f2fe'] : ['#f093fb', '#f5576c']} style={StyleSheet.absoluteFill} />
                         <View style={styles.cameraOverlay}>
                             {mode === 'weather' ? (
                                <MaterialCommunityIcons name="weather-partly-cloudy" size={80} color="rgba(255,255,255,0.8)" />
                             ) : (
                                <MaterialIcons name="museum" size={80} color="rgba(255,255,255,0.8)" />
                             )}
                             <Text style={{ color: 'white', marginTop: 10, fontWeight: 'bold' }}>
                                 {mode === 'weather' ? 'Virtual Scanner Active' : 'Virtual Historic Site'}
                             </Text>
                         </View>
                    </View>
                )}
                
                {/* Mode Hint Overlay */}
                <View style={styles.cameraHintContainer}>
                    <Text style={styles.cameraHintText}>
                        {mode === 'weather' ? 'Point at sky/environment' : 'Point at historic monument'}
                    </Text>
                </View>

                <TouchableOpacity 
                    onPress={activateVirtualMode}
                    style={{ position: 'absolute', top: 20, right: 20, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15, zIndex:100, borderWidth:1, borderColor:'rgba(255,255,255,0.3)' }}
                >
                    <Text style={{ color: 'white', fontSize: 12 }}>Switch to Virtual</Text>
                </TouchableOpacity>

            </View>
          ) : (
            // RESULT VIEW
            <View style={styles.previewContainer}>
              {mode === 'weather' && weatherData ? (
                  <>
                    <MaterialCommunityIcons name="weather-sunny" size={80} color={THEME.gold} />
                    <Text style={styles.weatherTitle}>{weatherData?.condition}</Text>
                    <Text style={styles.weatherTemp}>{weatherData?.temp}°C</Text>
                    <View style={styles.weatherDetails}>
                        <Text style={styles.detailText}>💧 {weatherData?.humidity}</Text>
                        <Text style={styles.detailText}>💨 {weatherData?.wind}</Text>
                    </View>
                  </>
              ) : landmarkData ? (
                  <>
                    <MaterialIcons name="account-balance" size={60} color={THEME.secondary} />
                    <Text style={styles.landmarkTitle}>{landmarkData.name}</Text>
                    <Text style={styles.landmarkLocation}>📍 {landmarkData.location}</Text>
                    <Text style={styles.landmarkEra}>Built: {landmarkData.era}</Text>
                  </>
              ) : null}

              <TouchableOpacity onPress={resetScanner} style={styles.rescanButton}>
                <Text style={styles.rescanText}>Scan Again</Text>
              </TouchableOpacity>
            </View>
          )}


          {/* Buttons Overlay */}
          {cameraActive && !weatherData && !landmarkData && (
             <View style={{ position: 'absolute', bottom: 20, width: '100%', alignItems: 'center', gap: 15, zIndex: 200 }}>
                {/* Manual Select Button (Historic Mode Only) */}
                {mode === 'historic' && !isScanning && (
                    <TouchableOpacity 
                        style={styles.manualButton}
                        onPress={() => setIsListVisible(true)}
                    >
                        <MaterialIcons name="list-alt" size={20} color="white" />
                        <Text style={{ color: 'white', fontWeight: '600' }}>Select Manually</Text>
                    </TouchableOpacity>
                )}
                {/* Main Scan Button */}
                <TouchableOpacity 
                  style={styles.scanButton} 
                  onPress={handleScan}
                  disabled={isScanning}
                >
                  <LinearGradient
                    colors={mode === 'weather' ? [THEME.primary, THEME.accent] : [THEME.secondary, THEME.gold]}
                    style={styles.scanGradient}
                  >
                    {isScanning ? (
                      <ActivityIndicator color="#000" />
                    ) : (
                      <>
                        <Ionicons name={mode === 'weather' ? "camera" : "scan-circle"} size={24} color="#000" />
                        <Text style={styles.scanText}>
                            {mode === 'weather' ? 'Analyze Weather' : 'Scan Monument'}
                        </Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
             </View>
          )} 
        </View>

        {/* ... (keep AI Agent section for Weather) */}
        {mode === 'weather' && weatherData && (
          <View style={styles.agentContainer}>
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']}
              style={styles.agentCard}
            >
              <View style={styles.agentHeader}>
                <View style={styles.agentIcon}>
                  <FontAwesome5 name="robot" size={20} color="#fff" />
                </View>
                <Text style={styles.agentTitle}>AI Travel Assistant</Text>
              </View>

              <Text style={styles.promptText}>How are you feeling right now?</Text>
              
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., I feel a bit cold..."
                  placeholderTextColor="rgba(255,255,255,0.3)"
                  value={userFeeling}
                  onChangeText={setUserFeeling}
                />
                <TouchableOpacity style={styles.micButton}>
                  <Ionicons name="mic" size={20} color={THEME.primary} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.adviceButton}
                onPress={generateAdvice}
              >
                 <Text style={styles.adviceButtonText}>Get Recommendation</Text>
              </TouchableOpacity>

              {aiAdvice ? (
                <View style={styles.adviceBox}>
                  <Text style={styles.adviceText}>"{aiAdvice}"</Text>
                  <TouchableOpacity onPress={() => speakAdvice(aiAdvice)} style={styles.replayButton}>
                    <Ionicons name="volume-high" size={20} color={THEME.primary} />
                  </TouchableOpacity>
                </View>
              ) : null}

            </LinearGradient>
          </View>
        )}

        {/* Historic Details Section */}
        {mode === 'historic' && landmarkData && (
            <View style={styles.agentContainer}>
                <LinearGradient
                    colors={['rgba(255, 0, 110, 0.1)', 'rgba(255, 214, 10, 0.05)']}
                    style={styles.agentCard}
                >
                    <View style={styles.agentHeader}>
                        <View style={[styles.agentIcon, { backgroundColor: THEME.secondary }]}>
                            <MaterialIcons name="record-voice-over" size={20} color="#fff" />
                        </View>
                        <Text style={styles.agentTitle}>{language === 'en' ? 'Audio History Guide' : 'ऑडियो इतिहास गाइड'}</Text>
                        
                        {/* Audio Controls */}
                        <TouchableOpacity style={styles.audioControl} onPress={toggleSpeaking}>
                            <Ionicons name={isSpeaking ? "pause-circle" : "play-circle"} size={32} color={THEME.gold} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={{ maxHeight: 200 }}>
                        <Text style={styles.historyText}>
                            {language === 'en' ? landmarkData.history : landmarkData.history_hi}
                        </Text>
                    </ScrollView>

                    <View style={styles.citationBox}>
                        <Text style={styles.citationText}>Source: Historic Archives AI</Text>
                    </View>

                </LinearGradient>
            </View>
        )}

      </ScrollView>

      {/* Manual Selection Modal */}
      <Modal
        visible={isListVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsListVisible(false)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Select Historic Site</Text>
                    <TouchableOpacity onPress={() => setIsListVisible(false)}>
                        <Ionicons name="close-circle" size={28} color="white" />
                    </TouchableOpacity>
                </View>
                
                <ScrollView contentContainerStyle={styles.modalList}>
                    {route.params?.place?.historical_places?.map((place, index) => (
                        <TouchableOpacity 
                            key={index} 
                            style={styles.modalItem}
                            onPress={() => handleScanHistoric(place)}
                        >
                            <LinearGradient
                                colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                                style={styles.modalItemGradient}
                            >
                                <MaterialIcons name="place" size={24} color={THEME.gold} />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.modalItemTitle}>{place.name}</Text>
                                    <Text style={styles.modalItemDesc} numberOfLines={1}>
                                        {place.desc}
                                    </Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                    {(!route.params?.place?.historical_places || route.params?.place?.historical_places.length === 0) && (
                        <Text style={{ color: 'white', textAlign: 'center', marginTop: 20 }}>No historic places found for this location.</Text>
                    )}
                </ScrollView>
            </View>
        </View>
      </Modal>

      {/* Navigation Footer */}
      {(aiAdvice || weatherData || landmarkData) && (
        <View style={styles.footer}>
          
          {/* Safety Check Button */}
          <TouchableOpacity 
            style={styles.safetyButton} 
            onPress={() => navigation.navigate('Safety', { location })}
          >
             <MaterialCommunityIcons name="shield-check" size={20} color="#fff" />
             <Text style={styles.safetyButtonText}>Guardian Eye Safety Check</Text>
          </TouchableOpacity>

          {/* Continue Button */}
          {(aiAdvice || landmarkData) && (
              <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                 <Text style={styles.continueText}>Continue to Packing</Text>
                 <Ionicons name="arrow-forward" size={20} color="#000" />
              </TouchableOpacity>
          )}

        </View>
      )}

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  header: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 10,
    minHeight: 50,
  },
  backButton: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  
  // Mode Toggle
  modeToggleContainer: {
      flexDirection: 'row',
      marginHorizontal: 20,
      marginBottom: 15,
      backgroundColor: 'rgba(255,255,255,0.1)',
      borderRadius: 16,
      padding: 4,
  },
  modeButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
      borderRadius: 12,
      gap: 8,
  },
  modeButtonActive: {
      backgroundColor: THEME.primary, // Or dynamic based on mode
      backgroundColor: '#fff',
  },
  modeText: {
      color: 'rgba(255,255,255,0.7)',
      fontWeight: '600',
  },
  modeTextActive: {
      color: '#000',
      fontWeight: 'bold',
  },

  scrollContent: {
    paddingBottom: 100,
  },
  cameraContainer: {
    marginHorizontal: 20,
    height: 400, 
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    position: 'relative',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    display: 'flex', 
  },
  camera: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  cameraOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
    gap: 10,
    width: '100%',
    height: '100%',
  },

  cameraHintContainer: {
      position: 'absolute',
      bottom: 140, 
      alignSelf: 'center',
      backgroundColor: 'rgba(0,0,0,0.6)',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
  },
  cameraHintText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  previewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 14, 39, 0.9)',
    padding: 20,
  },
  
  // Weather Styles
  weatherTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  weatherTemp: {
    fontSize: 48,
    fontWeight: 'bold',
    color: THEME.primary,
  },
  weatherDetails: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 10,
  },

  // Historic Styles
  landmarkTitle: {
      fontSize: 26,
      fontWeight: 'bold',
      color: THEME.gold,
      marginTop: 10,
      textAlign: 'center',
  },
  landmarkLocation: {
      fontSize: 16,
      color: 'rgba(255,255,255,0.8)',
      marginTop: 4,
  },
  landmarkEra: {
      fontSize: 14,
      color: THEME.secondary,
      marginTop: 4,
      fontWeight: 'bold',
      backgroundColor: 'rgba(255, 0, 110, 0.1)',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
  },
  historyText: {
      color: 'rgba(255,255,255,0.9)',
      fontSize: 15,
      lineHeight: 24,
  },

  detailText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
  },
  rescanButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  rescanText: {
    color: 'white',
  },
  scanButton: {
    alignSelf: 'center',
    zIndex: 200, 
  },

  scanGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    gap: 10,
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  scanText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  
  // Agent / Details
  agentContainer: {
    margin: 20,
    marginTop: 20,
  },
  agentCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  agentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  agentIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: THEME.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  agentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
  },
  audioControl: {
      padding: 5,
  },
  promptText: {
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  input: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 12,
    color: 'white',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  adviceButton: {
    backgroundColor: THEME.secondary,
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
  },
  adviceButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  adviceBox: {
    marginTop: 20,
    backgroundColor: 'rgba(0, 245, 255, 0.1)',
    padding: 15,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: THEME.primary,
  },
  adviceText: {
    color: 'white',
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
  },
  citationBox: {
      marginTop: 15,
      borderTopWidth: 1,
      borderTopColor: 'rgba(255,255,255,0.1)',
      paddingTop: 10,
  },
  citationText: {
      color: 'rgba(255,255,255,0.4)',
      fontSize: 12,
      fontStyle: 'italic',
  },
  replayButton: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: THEME.bg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  continueButton: {
    backgroundColor: THEME.gold,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  continueText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 18,
  },
  button: {
      paddingVertical: 12,
      paddingHorizontal: 30,
      backgroundColor: THEME.primary,
      borderRadius: 12,
  },
  buttonText: {
      fontWeight: 'bold',
      color: 'black',
      fontSize: 16,
  },
  safetyButton: {
    backgroundColor: 'rgba(255, 0, 85, 0.8)',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10, // Space between buttons
  },
  safetyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  
  // New Styles for Manual Select
  manualButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      backgroundColor: 'rgba(255,255,255,0.2)',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
  },
  modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.8)',
      justifyContent: 'flex-end',
  },
  modalContent: {
      backgroundColor: '#1a1f3a',
      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,
      padding: 20,
      height: '70%',
      borderTopWidth: 1,
      borderTopColor: THEME.primary,
  },
  modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255,255,255,0.1)',
      paddingBottom: 15,
  },
  modalTitle: {
      fontSize: 22,
      fontWeight: 'bold',
      color: 'white',
  },
  modalList: {
      paddingBottom: 40,
  },
  modalItem: {
      marginBottom: 15,
      borderRadius: 16,
      overflow: 'hidden',
  },
  modalItemGradient: {
      padding: 15,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
  },
  modalItemTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 4,
  },
  modalItemDesc: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: 14,
  }
});

export default WeatherMonitorScreen;
