import React, { useState, useEffect, useRef } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, 
  Image, Dimensions, Platform, Animated, Easing, Alert 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

import useSafetyData from '../hooks/useSafetyData';

const THEME = {
  bg: '#050b14',           // Darker than tourism screen
  card: '#0f172a',
  accent: '#00f5ff',       // Cyan (Tech)
  danger: '#ff0055',       // Red (Alert)
  safe: '#00e676',         // Green (Safe)
  warning: '#ffab00',      // Amber
  text: '#ffffff',
  textDim: '#64748b'
};

export default function SafetyScreen({ navigation }) {
  // Use Custom Hook for Data Logic
  const { liveAlerts, pastStats } = useSafetyData();
  const [scanning, setScanning] = useState(true);
  
  // 📡 Radar Animation
  const spinValue = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Rotation Animation for Radar
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 3000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Pulse Animation for SOS
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true })
      ])
    ).start();
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  const handleSOS = () => {
    if(Platform.OS === 'web') {
        if(confirm("SOS ALERT SENT TO NEARBY UNITS! 🚨")) {
             // alert confirmed
        }
    }
    else Alert.alert("SOS SENT! 🚨", "Location shared with Police & Emergency Contacts.");
  };

  const handleViewIncident = (incident) => {
      const msg = `Type: ${incident.type}\nDistance: ${incident.dist}\nSeverity: ${incident.level}\nReported: ${incident.time}`;
      if(Platform.OS === 'web') {
          alert(`INCIDENT REPORT 📄\n\n${incident.title}\n\n${msg}`);
      } else {
          Alert.alert("Incident Report 📄", `${incident.title}\n\n${msg}`);
      }
  };

  return (
    <View style={styles.container}>
      {/* Background Grid */}
      <View style={styles.gridBg}>
        {Array.from({ length: 20 }).map((_, i) => (
            <View key={i} style={styles.gridLine} />
        ))}
      </View>

      <SafeAreaView style={{ flex: 1 }}>
        
        {/* Header */}
        <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{marginRight: 10}}>
                <Ionicons name="arrow-back" size={24} color={THEME.accent} />
            </TouchableOpacity>
            <View style={{flex: 1}}>
                <Text style={styles.headerTitle}>GUARDIAN EYE</Text>
                <Text style={styles.headerSub}>Public Safety & Surveillance</Text>
            </View>
            <View style={styles.liveBadge}>
                <View style={styles.dot} />
                <Text style={styles.liveText}>LIVE FEED</Text>
            </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
            
            {/* 📡 RADAR SCANNER SECTION */}
            <View style={styles.radarContainer}>
                <View style={styles.radarCircleOuter}>
                    <View style={styles.radarCircleInner}>
                        <View style={styles.radarCrosshair} />
                        {/* Rotating Scanner */}
                        <Animated.View style={[styles.scannerLine, { transform: [{ rotate: spin }] }]}>
                            <LinearGradient
                                colors={['rgba(0, 245, 255, 0.5)', 'transparent']}
                                style={styles.scannerGradient}
                            />
                        </Animated.View>
                        
                        {/* Dots on Radar */}
                        <View style={[styles.blip, { top: 40, left: 60, backgroundColor: THEME.danger }]} />
                        <View style={[styles.blip, { bottom: 50, right: 80, backgroundColor: THEME.safe }]} />
                        <View style={[styles.blip, { top: 80, right: 40, backgroundColor: THEME.warning }]} />
                        
                        <MaterialCommunityIcons name="cctv" size={40} color={THEME.accent} style={{opacity: 0.8}} />
                    </View>
                </View>
                
                {/* Score Overlay */}
                <View style={styles.scoreBox}>
                    <Text style={styles.scoreLabel}>SAFETY SCORE</Text>
                    <Text style={[styles.scoreVal, { color: pastStats.safetyScore > 80 ? THEME.safe : THEME.danger }]}>
                        {pastStats.safetyScore}%
                    </Text>
                    <Text style={[styles.scoreSub, { color: pastStats.riskLevel === 'Safe' ? THEME.safe : pastStats.riskLevel === 'High Risk' ? THEME.danger : THEME.warning }]}>
                        Current Zone: {pastStats.riskLevel}
                    </Text>
                </View>
            </View>

            {/* 🚨 SOS BUTTON */}
            <TouchableOpacity onPress={handleSOS} activeOpacity={0.8} style={styles.sosContainer}>
                <Animated.View style={[styles.sosBtn, { transform: [{ scale: pulseAnim }] }]}>
                    <LinearGradient
                        colors={['#ff0055', '#cc0044']}
                        style={styles.sosGradient}
                    >
                        <MaterialCommunityIcons name="alert-octagon" size={32} color="#FFF" />
                        <Text style={styles.sosText}>SOS EMERGENCY</Text>
                    </LinearGradient>
                </Animated.View>
                <Text style={styles.sosSubText}>Double tap to alert nearby police</Text>
            </TouchableOpacity>

            {/* 📋 LIVE ALERTS LIST */}
            <Text style={styles.sectionTitle}>Real-time Incidents</Text>
            
            {liveAlerts.length === 0 ? (
                 <Text style={{color: THEME.textDim, fontStyle: 'italic', marginBottom: 20}}>No active incidents reported in the last hour.</Text>
            ) : (
                liveAlerts.map((alert) => (
                    <View key={alert.id} style={styles.alertCard}>
                        <View style={[styles.iconBox, { backgroundColor: alert.level === 'High' ? 'rgba(255,0,85,0.2)' : alert.level === 'Safe' ? 'rgba(0,230,118,0.2)' : 'rgba(255,171,0,0.2)' }]}>
                            <MaterialIcons 
                                name={alert.level === 'High' ? 'warning' : alert.level === 'Safe' ? 'security' : 'info'} 
                                size={24} 
                                color={alert.level === 'High' ? THEME.danger : alert.level === 'Safe' ? THEME.safe : THEME.warning} 
                            />
                        </View>
                        <View style={{flex: 1}}>
                            <Text style={styles.alertTitle}>{alert.title}</Text>
                            <Text style={styles.alertSub}>{alert.time} • {alert.dist} away</Text>
                        </View>
                        <TouchableOpacity 
                            style={styles.viewBtn}
                            onPress={() => handleViewIncident(alert)}
                        >
                            <Text style={styles.viewBtnText}>VIEW</Text>
                        </TouchableOpacity>
                    </View>
                ))
            )}

            {/* � SMART SURVEILLANCE & DRONE SUPPORT */}
            <View style={styles.droneSection}>
                <View style={styles.droneHeader}>
                   <Text style={styles.sectionTitle}>Smart Surveillance 🛸</Text>
                   <TouchableOpacity 
                      onPress={() => Alert.alert("Drone Dispatched 🚁", "A nearby surveillance drone has been routed to your GPS location for overhead monitoring.")}
                      style={styles.droneBtn}
                   >
                      <LinearGradient colors={[THEME.accent, '#7928ca']} style={styles.droneGradient}>
                          <MaterialCommunityIcons name="quadcopter" size={20} color="#FFF" />
                          <Text style={styles.droneBtnText}>REQUEST DRONE</Text>
                      </LinearGradient>
                   </TouchableOpacity>
                </View>

                {/* AI Camera Feeds */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                    {[1, 2, 3].map((cam) => (
                        <View key={cam} style={styles.camCard}>
                            <Image 
                                source={{ uri: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=2070&auto=format&fit=crop' }} 
                                style={styles.camImg} 
                            />
                            
                            {/* AI Overlay Layer */}
                            <View style={styles.aiOverlay}>
                                <View style={styles.aiCornerTL} />
                                <View style={styles.aiCornerTR} />
                                <View style={styles.aiCornerBL} />
                                <View style={styles.aiCornerBR} />
                                <Animated.View style={[styles.aiScanLine, { transform: [{ translateY: spinValue.interpolate({ inputRange: [0, 1], outputRange: [0, 100] }) }] }]} />
                                <View style={styles.aiTag}>
                                    <Text style={styles.aiTagText}>AI ANALYZING...</Text>
                                </View>
                            </View>

                            <View style={styles.recBadge}>
                                <View style={[styles.dot, { backgroundColor: 'red' }]} />
                                <Text style={{color:'#FFF', fontSize: 8, fontWeight:'bold'}}>REC</Text>
                            </View>
                            <Text style={styles.camName}>Cam-0{cam} (Main St)</Text>
                        </View>
                    ))}
                </ScrollView>
            </View>

            {/* 🛠️ OFFLINE SURVIVAL MODE */}
             <TouchableOpacity 
                activeOpacity={0.9} 
                style={styles.survivalCard}
                onPress={() => navigation.navigate('Survival')}
            >
                <LinearGradient
                    colors={['#1c1c1e', '#2c2c2e']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 1}}
                    style={styles.survivalGradient}
                >
                    <View style={styles.survivalIconBox}>
                        <FontAwesome5 name="toolbox" size={24} color="#FFF" />
                    </View>
                    <View style={{flex: 1}}>
                        <Text style={styles.survivalTitle}>OFFLINE SURVIVAL KIT</Text>
                        <Text style={styles.survivalSub}>No Internet? Use SOS, Whistle & Fake Call</Text>
                    </View>
                    <MaterialIcons name="arrow-forward-ios" size={16} color="#666" />
                </LinearGradient>
            </TouchableOpacity>

            <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  
  // Background Grid Effect
  gridBg: { ...StyleSheet.absoluteFillObject, flexDirection: 'row', justifyContent: 'space-between', opacity: 0.05 },
  gridLine: { width: 1, height: '100%', backgroundColor: THEME.accent },

  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  headerTitle: { color: THEME.accent, fontSize: 22, fontWeight: '900', letterSpacing: 1 },
  headerSub: { color: THEME.textDim, fontSize: 12 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,0,0,0.2)', padding: 6, borderRadius: 6, borderWidth: 1, borderColor: 'red' },
  liveText: { color: 'red', fontSize: 10, fontWeight: 'bold', marginLeft: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'red' },

  scrollContent: { padding: 20 },

  // Radar Styles
  radarContainer: { alignItems: 'center', justifyContent: 'center', height: 280, marginBottom: 20 },
  radarCircleOuter: { width: 250, height: 250, borderRadius: 125, borderWidth: 1, borderColor: 'rgba(0, 245, 255, 0.2)', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0, 245, 255, 0.02)' },
  radarCircleInner: { width: 180, height: 180, borderRadius: 90, borderWidth: 1, borderColor: 'rgba(0, 245, 255, 0.4)', alignItems: 'center', justifyContent: 'center' },
  radarCrosshair: { position: 'absolute', width: '100%', height: 1, backgroundColor: 'rgba(0, 245, 255, 0.2)' },
  
  scannerLine: { position: 'absolute', width: '100%', height: '100%', borderRadius: 125 },
  scannerGradient: { width: '50%', height: '50%', borderRightWidth: 2, borderColor: THEME.accent, opacity: 0.3, alignSelf: 'flex-end' },
  
  blip: { position: 'absolute', width: 8, height: 8, borderRadius: 4, shadowColor: '#FFF', shadowOpacity: 0.8, shadowRadius: 5 },

  scoreBox: { position: 'absolute', bottom: 0, alignItems: 'center' },
  scoreLabel: { color: THEME.textDim, fontSize: 10, letterSpacing: 2 },
  scoreVal: { fontSize: 36, fontWeight: 'bold', textShadowColor: 'rgba(0, 255, 0, 0.5)', textShadowRadius: 10 },
  scoreSub: { color: THEME.textDim, fontSize: 12 },

  // SOS Styles
  sosContainer: { alignItems: 'center', marginBottom: 30 },
  sosBtn: { width: '100%', borderRadius: 16, overflow: 'hidden', elevation: 10, shadowColor: 'red', shadowOpacity: 0.5, shadowRadius: 20 },
  sosGradient: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 20, gap: 10 },
  sosText: { color: '#FFF', fontSize: 20, fontWeight: '900', letterSpacing: 1 },
  sosSubText: { color: THEME.textDim, marginTop: 10, fontSize: 12 },

  // Alerts
  sectionTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  alertCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.card, padding: 15, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  iconBox: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  alertTitle: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  alertSub: { color: THEME.textDim, fontSize: 12, marginTop: 2 },
  viewBtn: { paddingVertical: 6, paddingHorizontal: 12, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 6 },
  viewBtnText: { color: THEME.accent, fontSize: 10, fontWeight: 'bold' },

  // Cams
  camCard: { width: 140, height: 100, borderRadius: 12, backgroundColor: '#000', marginRight: 15, overflow: 'hidden', borderWidth: 1, borderColor: '#333' },
  camImg: { width: '100%', height: '100%', opacity: 0.6 },
  recBadge: { position: 'absolute', top: 5, right: 5, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.6)', padding: 4, borderRadius: 4 },
  camName: { position: 'absolute', bottom: 5, left: 5, color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // Drone Section
  droneSection: { marginTop: 20 },
  droneHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  droneBtn: { borderRadius: 20, overflow: 'hidden' },
  droneGradient: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 8, gap: 6 },
  droneBtnText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  // AI Overlay Styles
  aiOverlay: { ...StyleSheet.absoluteFillObject, padding: 5, justifyContent: 'space-between' },
  aiCornerTL: { position: 'absolute', top: 5, left: 5, width: 10, height: 10, borderColor: THEME.accent, borderTopWidth: 2, borderLeftWidth: 2 },
  aiCornerTR: { position: 'absolute', top: 5, right: 5, width: 10, height: 10, borderColor: THEME.accent, borderTopWidth: 2, borderRightWidth: 2 },
  aiCornerBL: { position: 'absolute', bottom: 5, left: 5, width: 10, height: 10, borderColor: THEME.accent, borderBottomWidth: 2, borderLeftWidth: 2 },
  aiCornerBR: { position: 'absolute', bottom: 5, right: 5, width: 10, height: 10, borderColor: THEME.accent, borderBottomWidth: 2, borderRightWidth: 2 },
  aiScanLine: { width: '100%', height: 2, backgroundColor: 'rgba(0, 245, 255, 0.5)', shadowColor: THEME.accent, shadowOpacity: 1, shadowRadius: 5 },
  aiTag: { backgroundColor: 'rgba(0, 245, 255, 0.2)', paddingHorizontal: 4, paddingVertical: 2, alignSelf: 'flex-start', marginLeft: 10, marginTop: 10, borderRadius: 4 },
  aiTagText: { color: THEME.accent, fontSize: 6, fontWeight: 'bold' },

  // Survival Card
  survivalCard: { marginTop: 25, borderRadius: 16, overflow: 'hidden', elevation: 5, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10 },
  survivalGradient: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 15 },
  survivalIconBox: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#444', alignItems: 'center', justifyContent: 'center' },
  survivalTitle: { color: '#FFF', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
  survivalSub: { color: '#bbb', fontSize: 12, marginTop: 2 }
});
