import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, Vibration, 
  Modal, Image, Dimensions, Platform, Alert 
} from 'react-native';
import { Camera, useCameraPermissions } from 'expo-camera';
import * as SMS from 'expo-sms';
import * as Location from 'expo-location';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const THEME = {
  bg: '#000000',
  card: '#111',
  danger: '#ff0044',  // Red for SOS
  action: '#00f5ff',  // Cyan for Tools
  fake: '#22c55e',    // Green for Call
  text: '#FFF'
};

export default function SurvivalScreen({ navigation }) {
  // 🔦 TORCH STATE
  const [torchOn, setTorchOn] = useState(false);
  const [sosActive, setSosActive] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  
  // 🔊 WHISTLE STATE
  const [sound, setSound] = useState();
  const [whistleActive, setWhistleActive] = useState(false);

  // 📞 FAKE CALL STATE
  const [fakeCallVisible, setFakeCallVisible] = useState(false);
  const [callTimer, setCallTimer] = useState(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if(sound) sound.unloadAsync();
      stopSos();
    };
  }, []);

  // --- 1. SOS FLASHLIGHT LOGIC (Morse Code) ---
  const sosInterval = useRef(null);

  const toggleSos = async () => {
    if (!permission?.granted) {
      await requestPermission();
      return;
    }

    if (sosActive) {
      stopSos();
    } else {
      startSos();
    }
  };

  // --- 4. SOS ALERT SYSTEM ---
  const sendEmergencyAlert = async () => {
    // 1. Get Location
    let locationMsg = "My Location: Unknown";
    try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
            let loc = await Location.getCurrentPositionAsync({});
            locationMsg = `My Location: https://maps.google.com/?q=${loc.coords.latitude},${loc.coords.longitude}`;
        }
    } catch (e) {
        console.log("Location Error", e);
    }

    const message = `🚨 SOS! I NEED HELP! \n${locationMsg}\n- Sent via Wear2Rest Safety App`;

    // 2. Alert Police (Simulation)
    Alert.alert("🚨 CONTACTING AUTHORITIES", "Transmitting location to nearby Police Units...\n(Simulation: Police Alert Sent)");

    // 3. Send SMS to Parents (Fallback to manual send if background SMS not available)
    try {
        const isAvailable = await SMS.isAvailableAsync();
        if (isAvailable) {
            const { result } = await SMS.sendSMSAsync(
                ['9999999999'], // Replace with actual parent number from profile
                message
            );
        } else {
            Alert.alert("SMS Not Available", "Cannot send automatic SMS on this device.");
        }
    } catch (e) {
        console.log("SMS Error", e);
    }
  };

  const startSos = () => {
    setSosActive(true);
    setTorchOn(false); // Reset first
    
    // Trigger Alerts
    sendEmergencyAlert();

    // Morse Code Logic: ... --- ... (S O S)
    // S = dot dot dot, O = dash dash dash
    // Hum simple blink loop banayenge for demo
    let isBg = false;
    sosInterval.current = setInterval(() => {
        setTorchOn(prev => !prev);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }, 500); // Fast blink every 500ms
  };

  const stopSos = () => {
    setSosActive(false);
    setTorchOn(false);
    if (sosInterval.current) clearInterval(sosInterval.current);
  };

  // --- 2. SONIC WHISTLE LOGIC ---
  // --- 2. SONIC WHISTLE LOGIC ---
  const toggleWhistle = async () => {
    if (whistleActive) {
      if (sound) {
          await sound.stopAsync();
          await sound.unloadAsync();
          setSound(null);
      }
      setWhistleActive(false);
    } else {
      try {
          // Play a high pitch sound (Remote URL)
          const { sound: playbackObject } = await Audio.Sound.createAsync(
              { uri: 'https://www.soundjay.com/mechanical/sounds/smoke-detector-1.mp3' }, // High pitch alarm sound
              { shouldPlay: true, isLooping: true }
          );
          setSound(playbackObject);
          setWhistleActive(true);
      } catch (error) {
          console.error("Audio Error", error);
          Alert.alert("Error", "Could not play sound. Check internet.");
      }
    }
  };

  // --- 3. FAKE CALL LOGIC ---
  const triggerFakeCall = () => {
    Alert.alert("Fake Call Activated", "Call will arrive in 5 seconds. Get ready to act!");
    setTimeout(() => {
        setFakeCallVisible(true);
        Vibration.vibrate([500, 500, 500], true); // Ringtone Vibration
    }, 5000);
  };

  const endFakeCall = () => {
    setFakeCallVisible(false);
    Vibration.cancel();
  };

  return (
    <View style={styles.container}>
      {/* Invisible Camera for Torch (Native Only) */}
      {Platform.OS !== 'web' && (
        <Camera 
            style={{ width: 0, height: 0 }} 
            type={'back'} 
            flashMode={torchOn ? 'torch' : 'off'} 
        />
      )}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
            <Ionicons name="arrow-back" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.title}>SURVIVAL KIT 🛠️</Text>
        <Text style={styles.sub}>Offline Tools for Emergency</Text>
      </View>

      <View style={styles.grid}>
        
        {/* 🚨 SOS BUTTON */}
        <TouchableOpacity 
            style={[styles.bigCard, sosActive && { borderColor: THEME.danger, borderWidth: 2 }]} 
            onPress={toggleSos}
            activeOpacity={0.8}
        >
            <LinearGradient colors={sosActive ? [THEME.danger, '#990000'] : ['#222', '#111']} style={styles.gradient}>
                <MaterialCommunityIcons name="flashlight" size={50} color={sosActive ? "#FFF" : "#555"} />
                <Text style={styles.cardTitle}>{sosActive ? "SOS ACTIVE" : "SOS FLASH"}</Text>
                <Text style={styles.cardSub}>Morse Code Signal</Text>
            </LinearGradient>
        </TouchableOpacity>

        {/* 🔊 WHISTLE BUTTON */}
        <TouchableOpacity 
            style={[styles.bigCard, whistleActive && { borderColor: THEME.action, borderWidth: 2 }]} 
            onPress={toggleWhistle}
            activeOpacity={0.8}
        >
            <LinearGradient colors={whistleActive ? [THEME.action, '#009999'] : ['#222', '#111']} style={styles.gradient}>
                <MaterialCommunityIcons name="whistle" size={50} color={whistleActive ? "#000" : "#555"} />
                <Text style={[styles.cardTitle, whistleActive && {color:'#000'}]}>{whistleActive ? "STOP SOUND" : "WHISTLE"}</Text>
                <Text style={[styles.cardSub, whistleActive && {color:'#000'}]}>Repel Animals</Text>
            </LinearGradient>
        </TouchableOpacity>

        {/* 📞 FAKE CALL BUTTON */}
        <TouchableOpacity 
            style={styles.wideCard} 
            onPress={triggerFakeCall}
            activeOpacity={0.8}
        >
            <LinearGradient colors={['#22c55e', '#15803d']} style={styles.rowGradient}>
                <View>
                    <Text style={styles.rowTitle}>Trigger Fake Call</Text>
                    <Text style={styles.rowSub}>Rings in 5 seconds • Escape tool</Text>
                </View>
                <Ionicons name="call" size={32} color="#FFF" />
            </LinearGradient>
        </TouchableOpacity>

      </View>

      {/* --- FAKE CALL SCREEN (MODAL) --- */}
      <Modal visible={fakeCallVisible} animationType="slide" transparent={false}>
        <View style={styles.callContainer}>
            <LinearGradient colors={['#2c3e50', '#000000']} style={StyleSheet.absoluteFill} />
            
            <View style={{marginTop: 80, alignItems: 'center'}}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={60} color="#FFF" />
                </View>
                <Text style={styles.callerName}>Dad ❤️</Text>
                <Text style={styles.callStatus}>Incoming Call...</Text>
            </View>

            <View style={styles.callActions}>
                {/* Decline */}
                <TouchableOpacity onPress={endFakeCall} style={styles.declineBtn}>
                    <MaterialCommunityIcons name="phone-hangup" size={32} color="#FFF" />
                </TouchableOpacity>

                {/* Accept (Just closes for demo) */}
                <TouchableOpacity onPress={endFakeCall} style={styles.acceptBtn}>
                    <MaterialCommunityIcons name="phone" size={32} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg, padding: 20 },
  header: { marginTop: 40, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: '900', color: THEME.text, letterSpacing: 1 },
  sub: { color: '#888', fontSize: 14 },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  
  bigCard: { width: '48%', height: 180, borderRadius: 20, overflow: 'hidden', marginBottom: 15 },
  gradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 16, marginTop: 15 },
  cardSub: { color: 'rgba(255,255,255,0.5)', fontSize: 12 },

  wideCard: { width: '100%', height: 100, borderRadius: 20, overflow: 'hidden' },
  rowGradient: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 25 },
  rowTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  rowSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },

  // Call Screen Styles
  callContainer: { flex: 1, alignItems: 'center', justifyContent: 'space-between', paddingBottom: 80 },
  avatar: { width: 120, height: 120, borderRadius: 60, backgroundColor: '#555', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  callerName: { fontSize: 32, color: '#FFF', fontWeight: 'bold' },
  callStatus: { fontSize: 18, color: '#AAA', marginTop: 10 },
  callActions: { flexDirection: 'row', width: '80%', justifyContent: 'space-between' },
  declineBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#ff3b30', alignItems: 'center', justifyContent: 'center' },
  acceptBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#4cd964', alignItems: 'center', justifyContent: 'center' }
});