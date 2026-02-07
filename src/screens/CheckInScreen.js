import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Modal, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { BarCodeScanner } from 'expo-barcode-scanner';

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

// Mock user data (replace with real backend)
const INITIAL_USER_DATA = {
  points: 1250,
  level: 5,
  totalCheckins: 47,
  streak: 7,
  badges: ['Explorer', 'Early Bird', 'Weekend Warrior'],
  recentCheckins: [
    { id: 1, place: 'Manali', points: 50, time: '2 hours ago' },
    { id: 2, place: 'Rishikesh', points: 100, time: '1 day ago' },
    { id: 3, place: 'Goa Beach', points: 75, time: '2 days ago' },
  ]
};

const REWARDS = [
  { id: 1, name: '10% Off Hotel Booking', points: 500, icon: 'hotel', claimed: true },
  { id: 2, name: 'Free Meal Voucher', points: 750, icon: 'restaurant', claimed: false },
  { id: 3, name: 'Adventure Activity Pass', points: 1000, icon: 'hiking', claimed: false },
  { id: 4, name: 'Premium Membership', points: 2000, icon: 'star', claimed: false },
];

export default function CheckInScreen({ route, navigation }) {
  const { place } = route.params || {};
  
  const [userData, setUserData] = useState(INITIAL_USER_DATA);
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [checkInSuccess, setCheckInSuccess] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const pointsAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Request camera permission
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleCheckIn = (locationData) => {
    const pointsEarned = Math.floor(Math.random() * 100) + 50; // 50-150 points
    
    // Update user data
    setUserData(prev => ({
      ...prev,
      points: prev.points + pointsEarned,
      totalCheckins: prev.totalCheckins + 1,
      streak: prev.streak + 1,
      recentCheckins: [
        { id: Date.now(), place: locationData || place?.title || 'Unknown', points: pointsEarned, time: 'Just now' },
        ...prev.recentCheckins.slice(0, 4)
      ]
    }));

    // Animate points
    Animated.sequence([
      Animated.timing(pointsAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(pointsAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();

    setCheckInSuccess(true);
    setShowScanner(false);
    
    setTimeout(() => setCheckInSuccess(false), 3000);

    // Send to backend (implement your API call here)
    // sendCheckInToBackend({ location: locationData, points: pointsEarned, timestamp: Date.now() });
  };

  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    handleCheckIn(data);
  };

  const claimReward = (reward) => {
    if (userData.points >= reward.points && !reward.claimed) {
      if (Platform.OS === 'web') {
        if (confirm(`Claim ${reward.name} for ${reward.points} points?`)) {
          setUserData(prev => ({ ...prev, points: prev.points - reward.points }));
          alert('Reward claimed! Check your email for the voucher.');
        }
      } else {
        Alert.alert(
          'Claim Reward',
          `Use ${reward.points} points for ${reward.name}?`,
          [
            { text: 'Cancel', style: 'cancel' },
            { 
              text: 'Claim', 
              onPress: () => {
                setUserData(prev => ({ ...prev, points: prev.points - reward.points }));
                Alert.alert('Success!', 'Reward claimed! Check your email for the voucher.');
              }
            }
          ]
        );
      }
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={THEME.bgGradient} style={StyleSheet.absoluteFill} />
      
      {/* Floating Orbs */}
      <View style={styles.orb1} pointerEvents="none" />
      <View style={styles.orb2} pointerEvents="none" />

      <SafeAreaView style={{ flex: 1 }}>
        <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
          
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <Ionicons name="arrow-back" size={24} color={THEME.primary} />
            </TouchableOpacity>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.headerTitle}>Check-In & Earn</Text>
              <Text style={styles.headerSubtitle}>Get rewarded for exploring!</Text>
            </View>
            <TouchableOpacity onPress={() => setShowRewards(true)} style={styles.iconBtn}>
              <MaterialCommunityIcons name="gift" size={24} color={THEME.gold} />
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

            {/* Success Animation */}
            {checkInSuccess && (
              <Animated.View style={[styles.successBanner, { transform: [{ scale: scaleAnim }] }]}>
                <LinearGradient colors={['#22c55e', '#16a34a']} style={styles.successGradient}>
                  <Ionicons name="checkmark-circle" size={40} color="#fff" />
                  <Text style={styles.successText}>Check-In Successful! 🎉</Text>
                </LinearGradient>
              </Animated.View>
            )}

            {/* Points Card */}
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <LinearGradient
                colors={['rgba(255, 214, 10, 0.2)', 'rgba(255, 136, 0, 0.2)']}
                style={styles.pointsCard}
              >
                <View style={styles.pointsHeader}>
                  <View>
                    <Text style={styles.pointsLabel}>Your Points</Text>
                    <Animated.Text style={[
                      styles.pointsValue,
                      { transform: [{ scale: pointsAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] }) }] }
                    ]}>
                      {userData.points.toLocaleString()}
                    </Animated.Text>
                  </View>
                  <View style={styles.levelBadge}>
                    <MaterialCommunityIcons name="crown" size={24} color={THEME.gold} />
                    <Text style={styles.levelText}>Level {userData.level}</Text>
                  </View>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Ionicons name="location" size={20} color={THEME.primary} />
                    <Text style={styles.statValue}>{userData.totalCheckins}</Text>
                    <Text style={styles.statLabel}>Check-ins</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Ionicons name="flame" size={20} color={THEME.secondary} />
                    <Text style={styles.statValue}>{userData.streak}</Text>
                    <Text style={styles.statLabel}>Day Streak</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <MaterialCommunityIcons name="medal" size={20} color={THEME.gold} />
                    <Text style={styles.statValue}>{userData.badges.length}</Text>
                    <Text style={styles.statLabel}>Badges</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            {/* Check-In Button */}
            <TouchableOpacity 
              onPress={() => setShowScanner(true)}
              activeOpacity={0.9}
              style={styles.checkInButton}
            >
              <LinearGradient colors={[THEME.primary, THEME.accent]} style={styles.checkInGradient}>
                <View style={styles.qrIcon}>
                  <MaterialCommunityIcons name="qrcode-scan" size={40} color="#000" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.checkInTitle}>Scan QR Code to Check-In</Text>
                  <Text style={styles.checkInSubtitle}>Earn 50-150 points per location</Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#000" />
              </LinearGradient>
            </TouchableOpacity>

            {/* Manual Check-In Option */}
            <TouchableOpacity 
              onPress={() => handleCheckIn(place?.title || 'Current Location')}
              style={styles.manualCheckIn}
            >
              <LinearGradient colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']} style={styles.manualGradient}>
                <Ionicons name="location-outline" size={24} color={THEME.primary} />
                <Text style={styles.manualText}>Quick Check-In at Current Location</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Recent Check-ins */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Check-Ins</Text>
              {userData.recentCheckins.map((checkin) => (
                <LinearGradient
                  key={checkin.id}
                  colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']}
                  style={styles.checkinCard}
                >
                  <View style={styles.checkinIcon}>
                    <Ionicons name="location" size={20} color={THEME.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.checkinPlace}>{checkin.place}</Text>
                    <Text style={styles.checkinTime}>{checkin.time}</Text>
                  </View>
                  <View style={styles.checkinPoints}>
                    <Text style={styles.checkinPointsText}>+{checkin.points}</Text>
                    <MaterialCommunityIcons name="star" size={16} color={THEME.gold} />
                  </View>
                </LinearGradient>
              ))}
            </View>

            {/* Leaderboard Preview */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Leaderboard</Text>
                <TouchableOpacity>
                  <Text style={styles.viewAll}>View All</Text>
                </TouchableOpacity>
              </View>
              
              {[
                { rank: 1, name: 'Travel Expert', points: 3450 },
                { rank: 2, name: 'Adventure Seeker', points: 2890 },
                { rank: 3, name: 'You', points: userData.points, isUser: true },
              ].map((user) => (
                <LinearGradient
                  key={user.rank}
                  colors={user.isUser 
                    ? ['rgba(0, 245, 255, 0.15)', 'rgba(131, 56, 236, 0.15)']
                    : [THEME.card, 'rgba(255, 255, 255, 0.02)']
                  }
                  style={[styles.leaderboardCard, user.isUser && { borderColor: THEME.primary }]}
                >
                  <View style={[
                    styles.rankBadge,
                    user.rank === 1 && { backgroundColor: THEME.gold },
                    user.rank === 2 && { backgroundColor: '#94a3b8' },
                    user.rank === 3 && { backgroundColor: '#cd7f32' },
                  ]}>
                    <Text style={styles.rankText}>#{user.rank}</Text>
                  </View>
                  <Text style={[styles.leaderName, user.isUser && { color: THEME.primary }]}>
                    {user.name}
                  </Text>
                  <Text style={styles.leaderPoints}>{user.points.toLocaleString()}</Text>
                </LinearGradient>
              ))}
            </View>

            <View style={{ height: 50 }} />
          </ScrollView>

          {/* QR Scanner Modal */}
          <Modal visible={showScanner} animationType="slide" transparent={false}>
            <View style={styles.scannerContainer}>
              <LinearGradient colors={THEME.bgGradient} style={StyleSheet.absoluteFill} />
              
              <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.scannerHeader}>
                  <TouchableOpacity onPress={() => setShowScanner(false)} style={styles.closeBtn}>
                    <Ionicons name="close" size={28} color="#fff" />
                  </TouchableOpacity>
                  <Text style={styles.scannerTitle}>Scan Location QR Code</Text>
                </View>

                {hasPermission === null ? (
                  <Text style={styles.permissionText}>Requesting camera permission...</Text>
                ) : hasPermission === false ? (
                  <Text style={styles.permissionText}>No access to camera</Text>
                ) : (
                  <View style={styles.scannerBox}>
                    <BarCodeScanner
                      onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                      style={StyleSheet.absoluteFillObject}
                    />
                    <View style={styles.scannerOverlay}>
                      <View style={styles.scannerFrame} />
                    </View>
                  </View>
                )}

                {scanned && (
                  <TouchableOpacity
                    onPress={() => setScanned(false)}
                    style={styles.scanAgainBtn}
                  >
                    <Text style={styles.scanAgainText}>Tap to Scan Again</Text>
                  </TouchableOpacity>
                )}
              </SafeAreaView>
            </View>
          </Modal>

          {/* Rewards Modal */}
          <Modal visible={showRewards} animationType="slide" transparent={true}>
            <View style={styles.modalOverlay}>
              <LinearGradient colors={[THEME.card, 'rgba(255, 255, 255, 0.02)']} style={styles.rewardsModal}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Rewards & Offers</Text>
                  <TouchableOpacity onPress={() => setShowRewards(false)}>
                    <Ionicons name="close" size={28} color="#fff" />
                  </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                  {REWARDS.map((reward) => (
                    <TouchableOpacity
                      key={reward.id}
                      onPress={() => claimReward(reward)}
                      activeOpacity={0.9}
                      disabled={reward.claimed || userData.points < reward.points}
                    >
                      <LinearGradient
                        colors={reward.claimed 
                          ? ['rgba(255, 255, 255, 0.02)', 'rgba(255, 255, 255, 0.01)']
                          : [THEME.card, 'rgba(255, 255, 255, 0.03)']
                        }
                        style={[
                          styles.rewardCard,
                          reward.claimed && { opacity: 0.5 },
                          userData.points < reward.points && { opacity: 0.6 }
                        ]}
                      >
                        <View style={[styles.rewardIcon, { backgroundColor: reward.claimed ? '#666' : THEME.accent }]}>
                          <FontAwesome5 name={reward.icon} size={24} color="#fff" />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.rewardName}>{reward.name}</Text>
                          <View style={styles.rewardPoints}>
                            <MaterialCommunityIcons name="star" size={14} color={THEME.gold} />
                            <Text style={styles.rewardPointsText}>{reward.points} points</Text>
                          </View>
                        </View>
                        {reward.claimed ? (
                          <View style={styles.claimedBadge}>
                            <Text style={styles.claimedText}>Claimed</Text>
                          </View>
                        ) : userData.points >= reward.points ? (
                          <View style={styles.claimBtn}>
                            <Text style={styles.claimText}>Claim</Text>
                          </View>
                        ) : (
                          <MaterialCommunityIcons name="lock" size={24} color={THEME.textDim} />
                        )}
                      </LinearGradient>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </LinearGradient>
            </View>
          </Modal>

        </Animated.View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: THEME.bg },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 50 },

  // Orbs
  orb1: {
    position: 'absolute', width: 250, height: 250, borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.06)', top: -100, left: -100,
  },
  orb2: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(255, 0, 110, 0.05)', bottom: 200, right: -70,
  },

  // Header
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 20, paddingTop: Platform.OS === 'android' ? 50 : 20,
  },
  iconBtn: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0, 245, 255, 0.1)',
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(0, 245, 255, 0.2)',
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  headerSubtitle: { fontSize: 11, color: THEME.textDim },

  // Success Banner
  successBanner: { marginBottom: 20, borderRadius: 16, overflow: 'hidden' },
  successGradient: {
    flexDirection: 'row', alignItems: 'center', gap: 15,
    padding: 20, borderRadius: 16,
  },
  successText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },

  // Points Card
  pointsCard: {
    borderRadius: 24, padding: 25, marginBottom: 20,
    borderWidth: 1, borderColor: 'rgba(255, 214, 10, 0.3)',
  },
  pointsHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 20,
  },
  pointsLabel: { fontSize: 12, color: THEME.textDim, marginBottom: 5 },
  pointsValue: { fontSize: 42, fontWeight: 'bold', color: THEME.gold },
  levelBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255, 214, 10, 0.2)', paddingHorizontal: 15,
    paddingVertical: 8, borderRadius: 20,
  },
  levelText: { fontSize: 14, fontWeight: 'bold', color: THEME.gold },
  statsRow: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingTop: 20, borderTopWidth: 1, borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#fff', marginVertical: 5 },
  statLabel: { fontSize: 10, color: THEME.textDim },
  statDivider: { width: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)' },

  // Check-in Button
  checkInButton: { borderRadius: 20, overflow: 'hidden', marginBottom: 15 },
  checkInGradient: {
    flexDirection: 'row', alignItems: 'center', padding: 20, gap: 15,
  },
  qrIcon: {
    width: 60, height: 60, borderRadius: 16, backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  checkInTitle: { fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 4 },
  checkInSubtitle: { fontSize: 12, color: 'rgba(0, 0, 0, 0.7)' },

  // Manual Check-in
  manualCheckIn: { borderRadius: 16, overflow: 'hidden', marginBottom: 25 },
  manualGradient: {
    flexDirection: 'row', alignItems: 'center', padding: 18, gap: 12,
    borderWidth: 1, borderColor: THEME.cardBorder, borderRadius: 16,
  },
  manualText: { fontSize: 14, color: '#fff', fontWeight: '500' },

  // Sections
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 15,
  },
  viewAll: { fontSize: 13, color: THEME.primary, fontWeight: '600' },

  // Recent Check-ins
  checkinCard: {
    flexDirection: 'row', alignItems: 'center', padding: 15,
    borderRadius: 16, marginBottom: 10, borderWidth: 1, borderColor: THEME.cardBorder, gap: 12,
  },
  checkinIcon: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0, 245, 255, 0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  checkinPlace: { fontSize: 15, fontWeight: 'bold', color: '#fff', marginBottom: 3 },
  checkinTime: { fontSize: 11, color: THEME.textDim },
  checkinPoints: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255, 214, 10, 0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8,
  },
  checkinPointsText: { fontSize: 13, fontWeight: 'bold', color: THEME.gold },

  // Leaderboard
  leaderboardCard: {
    flexDirection: 'row', alignItems: 'center', padding: 15,
    borderRadius: 16, marginBottom: 10, borderWidth: 1, borderColor: THEME.cardBorder, gap: 15,
  },
  rankBadge: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: THEME.cardBorder,
    justifyContent: 'center', alignItems: 'center',
  },
  rankText: { fontSize: 13, fontWeight: 'bold', color: '#000' },
  leaderName: { flex: 1, fontSize: 15, fontWeight: '600', color: '#fff' },
  leaderPoints: { fontSize: 14, fontWeight: 'bold', color: THEME.gold },

  // Scanner Modal
  scannerContainer: { flex: 1, backgroundColor: THEME.bg },
  scannerHeader: {
    flexDirection: 'row', alignItems: 'center',
    padding: 20, paddingTop: Platform.OS === 'android' ? 50 : 20, gap: 15,
  },
  closeBtn: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center', alignItems: 'center',
  },
  scannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  permissionText: { fontSize: 16, color: THEME.textDim, textAlign: 'center', marginTop: 100 },
  scannerBox: { flex: 1, margin: 20, borderRadius: 24, overflow: 'hidden' },
  scannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center', alignItems: 'center',
  },
  scannerFrame: {
    width: 250, height: 250,
    borderWidth: 3, borderColor: THEME.primary, borderRadius: 20,
  },
  scanAgainBtn: {
    margin: 20, padding: 18, backgroundColor: THEME.primary,
    borderRadius: 16, alignItems: 'center',
  },
  scanAgainText: { fontSize: 16, fontWeight: 'bold', color: '#000' },

  // Rewards Modal
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'flex-end',
  },
  rewardsModal: {
    height: '80%', borderTopLeftRadius: 30, borderTopRightRadius: 30,
    padding: 25, borderWidth: 1, borderColor: THEME.cardBorder,
  },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 25,
  },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },

  // Reward Cards
  rewardCard: {
    flexDirection: 'row', alignItems: 'center', padding: 18,
    borderRadius: 16, marginBottom: 15, borderWidth: 1, borderColor: THEME.cardBorder, gap: 15,
  },
  rewardIcon: {
    width: 50, height: 50, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
  },
  rewardName: { fontSize: 15, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  rewardPoints: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rewardPointsText: { fontSize: 12, color: THEME.textDim },
  claimBtn: {
    backgroundColor: THEME.primary, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 12,
  },
  claimText: { fontSize: 13, fontWeight: 'bold', color: '#000' },
  claimedBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8,
  },
  claimedText: { fontSize: 11, color: THEME.textDim },
});
