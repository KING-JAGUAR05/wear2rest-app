import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

// --- 1. PLACE CARD (Manali Card) ---
export const PlaceCard = ({ title, description, image, tag, onPress }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.placeCard}>
    {image ? (
      <ImageBackground source={{ uri: image }} style={styles.cardBg} imageStyle={{ borderRadius: 15 }}>
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.cardOverlay} />
      </ImageBackground>
    ) : (
      <LinearGradient colors={['#2c3e50', '#000']} style={[styles.cardBg, {borderRadius: 15}]} />
    )}
    
    <View style={styles.cardContent}>
      {tag && <View style={styles.tagBadge}><Text style={styles.tagText}>{tag}</Text></View>}
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
    </View>
    <View style={styles.arrowBtn}>
       <MaterialIcons name="arrow-forward" size={20} color="white" />
    </View>
  </TouchableOpacity>
);

// --- 2. ACTIVITY SELECTOR (New) ---
export const ActivitySelector = ({ activities = [] }) => {
  const safeActivities = activities && activities.length > 0 ? activities : [
    { name: 'Trekking', icon: 'hiking' },
    { name: 'Camping', icon: 'forest' }
  ];

  return (
    <View style={{ marginVertical: 10, width: '100%' }}>
      <Text style={{ color: 'white', marginBottom: 10, fontWeight: 'bold', marginLeft: 5 }}>Activities</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {safeActivities.map((act, index) => (
          <View key={index} style={styles.activityChip}>
             <MaterialIcons name={act.icon || 'star'} size={16} color="white" />
             <Text style={styles.activityText}>{act.name}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

// --- 3. STAT CARD (Dashboard) ---
export const StatCard = ({ title, value, sub, icon, color1, color2 }) => (
  <View style={styles.statCard}>
    <View>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
    <LinearGradient colors={[color1 || '#333', color2 || '#555']} style={styles.iconBox}>
      <MaterialIcons name={icon || 'map'} size={24} color="white" />
    </LinearGradient>
  </View>
);

// --- 4. PROFILE HEADER ---
export const ProfileHeader = ({ name, badge }) => (
  <LinearGradient colors={['#0da2e7', '#3b82f6']} style={styles.header}>
    <View style={styles.row}>
      <View style={styles.avatar}><FontAwesome5 name="user-astronaut" size={30} color="white" /></View>
      <View style={{marginLeft: 15}}>
        <Text style={{color:'white', fontSize:20, fontWeight:'bold'}}>{name}</Text>
        <Text style={{color:'#eee'}}>{badge}</Text>
      </View>
    </View>
  </LinearGradient>
);

// --- 5. NAV BUTTON ---
export const NavButton = ({ title, navigation, routeName }) => (
  <TouchableOpacity onPress={() => navigation && navigation.navigate(routeName)} style={styles.navBtn}>
    <LinearGradient colors={['#FF512F', '#DD2476']} style={styles.btnGrad}>
      <Text style={styles.btnText}>{title}</Text>
      <MaterialIcons name="arrow-forward" size={20} color="white" />
    </LinearGradient>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  // Styles for all components
  placeCard: { height: 180, width: '100%', marginBottom: 20, borderRadius: 15, justifyContent: 'flex-end', backgroundColor: '#333' },
  cardBg: { ...StyleSheet.absoluteFillObject, borderRadius: 15 },
  cardOverlay: { flex: 1, borderRadius: 15 },
  cardContent: { padding: 15 },
  cardTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  cardDesc: { color: '#ccc', fontSize: 14 },
  tagBadge: { position: 'absolute', top: 15, left: 15, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  tagText: { color: '#4CAF50', fontSize: 12, fontWeight: 'bold' },
  arrowBtn: { position: 'absolute', right: 15, bottom: 15, backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 20 },
  
  activityChip: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.1)', padding: 10, borderRadius: 20, marginRight: 10, alignItems: 'center', gap: 5 },
  activityText: { color: 'white', fontSize: 12 },

  statCard: { backgroundColor:'white', padding:15, borderRadius:12, marginBottom:10, flexDirection:'row', justifyContent:'space-between', width:'100%', elevation: 3 },
  statTitle: { color:'gray', fontSize:12 }, statValue: { fontSize:18, fontWeight:'bold', color:'black' }, statSub: { fontSize:10, color:'gray' },
  iconBox: { padding:8, borderRadius:8 },

  header: { padding:20, borderRadius:15, marginBottom:20, width: '100%' },
  row: { flexDirection:'row', alignItems:'center' },
  avatar: { width:60, height:60, borderRadius:30, borderWidth:2, borderColor:'white', justifyContent:'center', alignItems:'center' },
  navBtn: { marginTop: 20, width: '100%', borderRadius: 10, overflow: 'hidden' },
  btnGrad: { padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});