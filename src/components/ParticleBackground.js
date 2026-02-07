import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');
const PARTICLES = Array.from({ length: 20 }).map((_, i) => i);

export default function ParticleBackground() {
  const animations = useRef(PARTICLES.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    animations.forEach((anim, i) => {
      const float = () => {
        Animated.sequence([
          Animated.timing(anim, { toValue: 1, duration: 3000 + Math.random() * 2000, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 0, duration: 3000 + Math.random() * 2000, useNativeDriver: true }),
        ]).start(() => float());
      };
      float();
    });
  }, []);

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={StyleSheet.absoluteFill} />
      {PARTICLES.map((_, i) => (
        <Animated.View
          key={i}
          style={[styles.particle, {
              left: Math.random() * width,
              top: Math.random() * height,
              opacity: animations[i],
              transform: [{ scale: Math.random() }]
          }]}
        />
      ))}
    </View>
  );
}
const styles = StyleSheet.create({ particle: { position: 'absolute', width: 4, height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 } });