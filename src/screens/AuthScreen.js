import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback,
  Animated
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function AuthScreen({ navigation }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 20,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validateForm = () => {
    let newErrors = {};
    if (!isLogin && !formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!formData.email.includes("@")) newErrors.email = "Invalid email";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Min 6 chars required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if(Platform.OS !== 'web') Keyboard.dismiss(); // Web par keyboard dismiss ki zaroorat nahi
    
    if (!validateForm()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.replace('Home');
    }, 1500);
  };

  const THEME = {
    bg: '#0a0e27',
    bgGradient: ['#0a0e27', '#1a1f3a'],
    primary: '#00f5ff',
    secondary: '#ff006e',
    accent: '#8338ec',
    text: '#ffffff',
    textDim: 'rgba(255, 255, 255, 0.6)',
  };

  return (
    // ✅ FIX: Web par TouchableWithoutFeedback click block karta hai, isliye isse sirf mobile par active rakha hai
    <TouchableWithoutFeedback onPress={Platform.OS === 'web' ? undefined : Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={THEME.bg} translucent />

        {/* Animated Background */}
        <LinearGradient
          colors={THEME.bgGradient}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Floating Orbs - ✅ FIX: pointerEvents="none" added so clicks pass through */}
        <View style={styles.orb1} pointerEvents="none" />
        <View style={styles.orb2} pointerEvents="none" />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled" // ✅ Ensure taps work on list
          >
            {/* Logo Section with Animation */}
            <Animated.View style={[styles.logoContainer, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
              <View style={styles.logoCircle}>
                <LinearGradient
                  colors={[THEME.primary, THEME.accent]}
                  style={styles.logoGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <MaterialCommunityIcons name="tent" size={40} color="#fff" />
                </LinearGradient>
              </View>
              <Text style={styles.appName}>Wear2Rest</Text>
              <View style={styles.badge}>
                <LinearGradient colors={[THEME.primary, THEME.accent]} style={styles.badgeGradient}>
                  <Ionicons name="location" size={12} color="#000" />
                  <Text style={styles.badgeText}>EXPLORER EDITION</Text>
                </LinearGradient>
              </View>
            </Animated.View>

            {/* Auth Card with Glass Effect */}
            <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
              <LinearGradient
                colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                style={styles.cardGradient}
              >
                {/* Header */}
                <View style={styles.headerRow}>
                  <Text style={styles.headerText}>
                    {isLogin ? "Welcome Back 👋" : "Join the Adventure 🚀"}
                  </Text>
                  <Text style={styles.headerSub}>
                    {isLogin ? "Continue your journey" : "Create your explorer account"}
                  </Text>
                </View>

                {/* Toggle Login/Signup */}
                <View style={styles.toggleContainer}>
                  <TouchableOpacity
                    onPress={() => setIsLogin(true)}
                    style={[styles.toggleBtn, isLogin && styles.activeToggle]}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={isLogin ? [THEME.primary, THEME.accent] : ['transparent', 'transparent']}
                      style={styles.toggleGradient}
                    >
                      <Text style={[styles.toggleText, isLogin && styles.activeText]}>Login</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setIsLogin(false)}
                    style={[styles.toggleBtn, !isLogin && styles.activeToggle]}
                    activeOpacity={0.7}
                  >
                    <LinearGradient
                      colors={!isLogin ? [THEME.primary, THEME.accent] : ['transparent', 'transparent']}
                      style={styles.toggleGradient}
                    >
                      <Text style={[styles.toggleText, !isLogin && styles.activeText]}>Sign Up</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>

                {/* Name Input (Signup only) */}
                {!isLogin && (
                  <View style={styles.inputContainer}>
                    <View style={[styles.inputWrapper, errors.name && styles.inputError]}>
                      <Ionicons name="person-outline" color={THEME.primary} size={20} style={styles.icon} />
                      <TextInput
                        placeholder="Full Name"
                        placeholderTextColor="rgba(255, 255, 255, 0.4)"
                        style={styles.input}
                        value={formData.name}
                        onChangeText={(val) => handleInputChange("name", val)}
                      />
                    </View>
                    {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                  </View>
                )}

                {/* Email Input */}
                <View style={styles.inputContainer}>
                  <View style={[styles.inputWrapper, errors.email && styles.inputError]}>
                    <Ionicons name="mail-outline" color={THEME.primary} size={20} style={styles.icon} />
                    <TextInput
                      placeholder="Email Address"
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      style={styles.input}
                      value={formData.email}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      onChangeText={(val) => handleInputChange("email", val)}
                    />
                  </View>
                  {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <View style={[styles.inputWrapper, errors.password && styles.inputError]}>
                    <Ionicons name="lock-closed-outline" color={THEME.primary} size={20} style={styles.icon} />
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor="rgba(255, 255, 255, 0.4)"
                      style={styles.input}
                      value={formData.password}
                      secureTextEntry={!showPassword}
                      onChangeText={(val) => handleInputChange("password", val)}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons 
                        name={showPassword ? "eye-off-outline" : "eye-outline"} 
                        color={THEME.primary} 
                        size={20} 
                      />
                    </TouchableOpacity>
                  </View>
                  {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                </View>

                {/* Submit Button */}
                <TouchableOpacity onPress={handleSubmit} disabled={isLoading} activeOpacity={0.9}>
                  <LinearGradient
                    colors={[THEME.primary, THEME.accent]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.submitBtn}
                  >
                    <Text style={styles.submitText}>
                      {isLoading ? "CONNECTING..." : isLogin ? "LOG IN" : "CREATE ACCOUNT"}
                    </Text>
                    {!isLoading && <Ionicons name="arrow-forward" size={20} color="#000" />}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Footer Text */}
                <TouchableOpacity onPress={() => setIsLogin(!isLogin)} style={{ marginTop: 20 }}>
                  <Text style={styles.footerText}>
                    {isLogin ? "New explorer? " : "Already have an account? "}
                    <Text style={styles.linkText}>{isLogin ? "Sign Up" : "Log In"}</Text>
                  </Text>
                </TouchableOpacity>

                {/* Demo Tip */}
                <View style={styles.demoBox}>
                  <LinearGradient
                    colors={['rgba(255, 214, 10, 0.15)', 'rgba(255, 0, 110, 0.15)']}
                    style={styles.demoGradient}
                  >
                    <Ionicons name="bulb-outline" color="#ffd60a" size={16} />
                    <Text style={styles.demoText}>Tip: Works without signup - just tap Login!</Text>
                  </LinearGradient>
                </View>
              </LinearGradient>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 25, paddingTop: 60 },

  // Orbs
  orb1: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0, 245, 255, 0.08)',
    top: -50,
    right: -80,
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
    bottom: -40,
    left: -60,
    shadowColor: '#ff006e',
    shadowOpacity: 0.3,
    shadowRadius: 30,
  },

  // Logo
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 15,
    shadowColor: '#00f5ff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  logoGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appName: { 
    fontSize: 36, 
    fontWeight: 'bold', 
    color: '#fff',
    textShadowColor: '#00f5ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  badge: {
    marginTop: 10,
    borderRadius: 12,
    overflow: 'hidden',
  },
  badgeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: { color: '#000', fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },

  // Card
  card: {
    borderRadius: 28,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 28,
    shadowColor: '#00f5ff',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.2,
    shadowRadius: 25,
    elevation: 10,
  },
  headerRow: { marginBottom: 25, alignItems: 'center' },
  headerText: { fontSize: 26, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  headerSub: { fontSize: 14, color: 'rgba(255, 255, 255, 0.6)', marginTop: 6 },

  // Toggle
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 16,
    padding: 4,
    marginBottom: 25,
  },
  toggleBtn: { flex: 1, borderRadius: 12, overflow: 'hidden' },
  toggleGradient: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeToggle: {},
  toggleText: { color: 'rgba(255, 255, 255, 0.5)', fontWeight: 'bold', fontSize: 14 },
  activeText: { color: '#000' },

  // Inputs
  inputContainer: { marginBottom: 18 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    height: 58,
    paddingHorizontal: 15,
  },
  inputError: { borderColor: '#ff006e' },
  icon: { marginRight: 12 },
  input: { flex: 1, color: '#fff', fontSize: 15, fontWeight: '500' },
  errorText: { color: '#ff006e', fontSize: 12, marginTop: 6, marginLeft: 5 },

  // Submit Button
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 58,
    borderRadius: 18,
    marginTop: 10,
    gap: 10,
    shadowColor: '#00f5ff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
    elevation: 8,
  },
  submitText: { color: '#000', fontSize: 15, fontWeight: 'bold', letterSpacing: 1 },

  // Footer
  footerText: { color: 'rgba(255, 255, 255, 0.6)', textAlign: 'center', fontSize: 14 },
  linkText: { color: '#00f5ff', fontWeight: 'bold' },

  // Demo Box
  demoBox: {
    borderRadius: 14,
    marginTop: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 214, 10, 0.2)',
    borderStyle: 'dashed',
  },
  demoGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    justifyContent: 'center',
    padding: 12,
  },
  demoText: { color: '#ffd60a', fontSize: 12, fontWeight: '600' },
});