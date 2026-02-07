import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

/**
 * Glassmorphic Card Component
 * Modern glass effect with blur background
 */
export const GlassCard = ({ children, style, intensity = 80 }) => (
  <View style={[styles.glassCard, style]}>
    <BlurView intensity={intensity} tint="dark" style={StyleSheet.absoluteFill} />
    <View style={styles.glassContent}>{children}</View>
  </View>
);

/**
 * Gradient Button with hover effect
 */
export const GradientButton = ({ title, onPress, colors, icon, iconLib, style, disabled }) => {
  const IconComponent = iconLib === 'FontAwesome5' ? FontAwesome5 : MaterialIcons;
  const buttonColors = colors || ['#3b82f6', '#1e40af'];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
      style={[styles.gradientButton, style]}
    >
      <LinearGradient
        colors={buttonColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientButtonInner}
      >
        {icon && <IconComponent name={icon} size={22} color="white" style={{ marginRight: 10 }} />}
        <Text style={styles.gradientButtonText}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

/**
 * Modern Info Card with Icon
 */
export const InfoCard = ({ icon, title, value, subtitle, color, onPress }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.9}
    style={styles.infoCard}
  >
    <LinearGradient
      colors={[`${color}15`, `${color}05`]}
      style={styles.infoCardGradient}
    >
      <View style={[styles.infoIconContainer, { backgroundColor: color }]}>
        <MaterialIcons name={icon} size={28} color="white" />
      </View>
      <View style={styles.infoCardContent}>
        <Text style={styles.infoCardTitle}>{title}</Text>
        <Text style={styles.infoCardValue}>{value}</Text>
        {subtitle && <Text style={styles.infoCardSubtitle}>{subtitle}</Text>}
      </View>
      <MaterialIcons name="chevron-right" size={24} color="#666" />
    </LinearGradient>
  </TouchableOpacity>
);

/**
 * Achievement Badge
 */
export const AchievementBadge = ({ icon, title, description, unlocked }) => (
  <View style={styles.achievementBadge}>
    <LinearGradient
      colors={unlocked ? ['#FFD700', '#FFA500'] : ['#333', '#222']}
      style={styles.achievementGradient}
    >
      <View style={styles.achievementIcon}>
        <FontAwesome5
          name={icon}
          size={32}
          color={unlocked ? 'white' : '#555'}
        />
      </View>
      <Text style={[styles.achievementTitle, !unlocked && styles.lockedText]}>
        {title}
      </Text>
      <Text style={[styles.achievementDesc, !unlocked && styles.lockedText]}>
        {description}
      </Text>
      {!unlocked && (
        <View style={styles.lockOverlay}>
          <MaterialIcons name="lock" size={20} color="#888" />
        </View>
      )}
    </LinearGradient>
  </View>
);

/**
 * Progress Ring Component
 */
export const ProgressRing = ({ progress, size = 100, strokeWidth = 10, color = '#3b82f6', label }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progressValue = Math.min(Math.max(progress, 0), 100);
  const strokeDashoffset = circumference - (progressValue / 100) * circumference;

  return (
    <View style={[styles.progressRing, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        {/* Background Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#333"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.progressRingCenter}>
        <Text style={styles.progressRingValue}>{Math.round(progressValue)}%</Text>
        {label && <Text style={styles.progressRingLabel}>{label}</Text>}
      </View>
    </View>
  );
};

/**
 * Animated Notification Card
 */
export const NotificationCard = ({ type = 'info', title, message, onClose }) => {
  const colors = {
    info: ['#3b82f6', '#1e40af'],
    success: ['#10b981', '#059669'],
    warning: ['#f59e0b', '#d97706'],
    error: ['#ef4444', '#dc2626'],
  };

  const icons = {
    info: 'info',
    success: 'check-circle',
    warning: 'warning',
    error: 'error',
  };

  return (
    <View style={styles.notificationCard}>
      <LinearGradient
        colors={colors[type]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.notificationGradient}
      >
        <MaterialIcons name={icons[type]} size={28} color="white" />
        <View style={styles.notificationContent}>
          <Text style={styles.notificationTitle}>{title}</Text>
          {message && <Text style={styles.notificationMessage}>{message}</Text>}
        </View>
        {onClose && (
          <TouchableOpacity onPress={onClose}>
            <MaterialIcons name="close" size={24} color="white" />
          </TouchableOpacity>
        )}
      </LinearGradient>
    </View>
  );
};

/**
 * Feature Card with Image Background
 */
export const FeatureCard = ({ title, description, icon, gradient, onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.featureCard} activeOpacity={0.9}>
    <LinearGradient
      colors={gradient || ['#667eea', '#764ba2']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.featureGradient}
    >
      <View style={styles.featureIcon}>
        <MaterialIcons name={icon} size={40} color="white" />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDesc}>{description}</Text>
      <View style={styles.featureArrow}>
        <MaterialIcons name="arrow-forward" size={24} color="white" />
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

/**
 * Metric Display Card
 */
export const MetricCard = ({ value, label, trend, trendValue, icon, color }) => (
  <View style={styles.metricCard}>
    <View style={styles.metricHeader}>
      <View style={[styles.metricIconContainer, { backgroundColor: `${color}20` }]}>
        <MaterialIcons name={icon} size={24} color={color} />
      </View>
      {trend && (
        <View style={styles.trendContainer}>
          <MaterialIcons
            name={trend === 'up' ? 'trending-up' : 'trending-down'}
            size={18}
            color={trend === 'up' ? '#10b981' : '#ef4444'}
          />
          <Text style={[styles.trendValue, { color: trend === 'up' ? '#10b981' : '#ef4444' }]}>
            {trendValue}
          </Text>
        </View>
      )}
    </View>
    <Text style={styles.metricValue}>{value}</Text>
    <Text style={styles.metricLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  // Glass Card
  glassCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  glassContent: {
    padding: 20,
  },

  // Gradient Button
  gradientButton: {
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  gradientButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  gradientButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Info Card
  infoCard: {
    marginBottom: 15,
    borderRadius: 16,
    overflow: 'hidden',
  },
  infoCardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  infoIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCardContent: {
    flex: 1,
    marginLeft: 15,
  },
  infoCardTitle: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 4,
  },
  infoCardValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
  },
  infoCardSubtitle: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },

  // Achievement Badge
  achievementBadge: {
    width: width * 0.43,
    marginBottom: 15,
    borderRadius: 16,
    overflow: 'hidden',
  },
  achievementGradient: {
    padding: 20,
    alignItems: 'center',
    minHeight: 150,
  },
  achievementIcon: {
    marginBottom: 10,
  },
  achievementTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  achievementDesc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    textAlign: 'center',
  },
  lockedText: {
    color: '#555',
  },
  lockOverlay: {
    position: 'absolute',
    top: 10,
    right: 10,
  },

  // Progress Ring
  progressRing: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRingCenter: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRingValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  progressRingLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 4,
  },

  // Notification Card
  notificationCard: {
    marginVertical: 10,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  notificationGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  notificationContent: {
    flex: 1,
    marginLeft: 12,
  },
  notificationTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  notificationMessage: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
  },

  // Feature Card
  featureCard: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  featureGradient: {
    padding: 24,
    minHeight: 180,
  },
  featureIcon: {
    marginBottom: 15,
  },
  featureTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  featureDesc: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    lineHeight: 20,
  },
  featureArrow: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Metric Card
  metricCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    minWidth: width * 0.43,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  metricIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trendValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 14,
    color: '#aaa',
  },
});

// Note: For ProgressRing, you'll need react-native-svg
// Install with: npx expo install react-native-svg
import Svg, { Circle } from 'react-native-svg';

export default {
  GlassCard,
  GradientButton,
  InfoCard,
  AchievementBadge,
  ProgressRing,
  NotificationCard,
  FeatureCard,
  MetricCard,
};
