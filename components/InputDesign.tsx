import * as React from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  Animated, 
  Dimensions,
  TouchableOpacity,
  Easing 
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get('window');

function InputDesign() {
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;
  const floatAnim = React.useRef(new Animated.Value(0)).current;
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  const particleAnims = React.useRef(
    Array.from({ length: 30 }).map(() => ({
      x: new Animated.Value(Math.random() * width),
      y: new Animated.Value(Math.random() * height),
      opacity: new Animated.Value(Math.random()),
      scale: new Animated.Value(Math.random() * 0.5 + 0.5)
    }))
  ).current;

  React.useEffect(() => {
    // 3D Rotation Animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 8000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Float Animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulse Animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Particle Animations
    particleAnims.forEach((particle, index) => {
      const animateParticle = () => {
        Animated.parallel([
          Animated.timing(particle.y, {
            toValue: -50,
            duration: 5000 + Math.random() * 3000,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.timing(particle.opacity, {
              toValue: 0.8,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(particle.opacity, {
              toValue: 0,
              duration: 2000,
              useNativeDriver: true,
            }),
          ]),
        ]).start(() => {
          particle.y.setValue(height + 50);
          particle.x.setValue(Math.random() * width);
          particle.opacity.setValue(0);
          animateParticle();
        });
      };
      setTimeout(() => animateParticle(), index * 100);
    });
  }, []);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -20],
  });

  const perspective = rotateAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 15, 0],
  });

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={['#0a1929', '#1a237e', '#0d47a1', '#01579b', '#006064']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Animated Particles */}
      {particleAnims.map((particle, index) => (
        <Animated.View
          key={index}
          style={[
            styles.particle,
            {
              transform: [
                { translateX: particle.x },
                { translateY: particle.y },
                { scale: particle.scale },
              ],
              opacity: particle.opacity,
            },
          ]}
        />
      ))}

      {/* Glowing Orbs Background */}
      <View style={styles.orbContainer}>
        <Animated.View style={[styles.orb, styles.orb1, { transform: [{ scale: pulseAnim }] }]}>
          <LinearGradient
            colors={['rgba(33, 150, 243, 0.4)', 'rgba(33, 150, 243, 0.1)']}
            style={styles.orbGradient}
          />
        </Animated.View>
        <Animated.View style={[styles.orb, styles.orb2, { transform: [{ scale: pulseAnim }] }]}>
          <LinearGradient
            colors={['rgba(63, 81, 181, 0.4)', 'rgba(63, 81, 181, 0.1)']}
            style={styles.orbGradient}
          />
        </Animated.View>
      </View>

      {/* Main 3D Card Container */}
      <View style={styles.contentContainer}>
        <Animated.View
          style={[
            styles.cardContainer,
            {
              transform: [
                { translateY },
                { scale: scaleAnim },
                { perspective: 1000 },
                { rotateY: perspective },
              ],
            },
          ]}
        >
          <LinearGradient
            colors={['rgba(30, 64, 175, 0.9)', 'rgba(17, 24, 39, 0.95)']}
            style={styles.card}
          >
            {/* 3D Rotating Element */}
            <Animated.View
              style={[
                styles.rotatingElement,
                {
                  transform: [
                    { rotate },
                    { perspective: 500 },
                    { rotateX: '15deg' },
                  ],
                },
              ]}
            >
              <LinearGradient
                colors={['#3b82f6', '#1d4ed8', '#1e40af']}
                style={styles.rotatingGradient}
              />
            </Animated.View>

            {/* Content */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>3D Experience</Text>
              <Text style={styles.subtitle}>Dark Blue Gradient Theme</Text>
              <Text style={styles.description}>
                Immersive animations with depth and perspective
              </Text>
            </View>

            {/* Interactive Button */}
            <TouchableOpacity
              onPress={handlePress}
              activeOpacity={0.8}
              style={styles.buttonContainer}
            >
              <LinearGradient
                colors={['#2196F3', '#1976D2', '#0D47A1']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Interact</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Decorative Elements */}
            <View style={styles.decorativeContainer}>
              {[...Array(5)].map((_, i) => (
                <Animated.View
                  key={i}
                  style={[
                    styles.decorativeLine,
                    {
                      width: 60 - i * 10,
                      opacity: 0.3 - i * 0.05,
                      transform: [{ translateX: rotateAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, i * 5],
                      })}]
                    },
                  ]}
                />
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Floating Info Cards */}
        <View style={styles.infoCardsContainer}>
          {[
            { label: 'Depth', value: '3D', color: '#2196F3' },
            { label: 'Motion', value: 'Fluid', color: '#1976D2' },
            { label: 'Style', value: 'Modern', color: '#0D47A1' },
          ].map((item, index) => (
            <Animated.View
              key={index}
              style={[
                styles.infoCard,
                {
                  transform: [
                    {
                      translateY: floatAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -10 - index * 5],
                      }),
                    },
                  ],
                },
              ]}
            >
              <LinearGradient
                colors={[`${item.color}80`, `${item.color}40`]}
                style={styles.infoCardGradient}
              >
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </LinearGradient>
            </Animated.View>
          ))}
        </View>
      </View>

      {/* Bottom Ambient Light */}
      <LinearGradient
        colors={['transparent', 'rgba(33, 150, 243, 0.2)', 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.bottomLight}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a1929',
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 3,
    backgroundColor: '#2196F3',
    borderRadius: 1.5,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  orbContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  orb: {
    position: 'absolute',
    borderRadius: 1000,
  },
  orb1: {
    width: 300,
    height: 300,
    top: -100,
    right: -100,
  },
  orb2: {
    width: 250,
    height: 250,
    bottom: -50,
    left: -80,
  },
  orbGradient: {
    flex: 1,
    borderRadius: 1000,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardContainer: {
    width: width * 0.9,
    maxWidth: 400,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 20,
  },
  card: {
    borderRadius: 24,
    padding: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(33, 150, 243, 0.3)',
  },
  rotatingElement: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 80,
    height: 80,
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
  },
  rotatingGradient: {
    flex: 1,
    borderRadius: 16,
  },
  textContainer: {
    marginTop: 40,
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textShadowColor: 'rgba(33, 150, 243, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#90CAF9',
    marginBottom: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#B3E5FC',
    lineHeight: 20,
    opacity: 0.9,
  },
  buttonContainer: {
    marginTop: 20,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  decorativeContainer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    gap: 6,
  },
  decorativeLine: {
    height: 2,
    backgroundColor: '#2196F3',
    borderRadius: 1,
  },
  infoCardsContainer: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 15,
  },
  infoCard: {
    flex: 1,
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  infoCardGradient: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(33, 150, 243, 0.2)',
  },
  infoLabel: {
    fontSize: 11,
    color: '#B3E5FC',
    marginBottom: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  bottomLight: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    pointerEvents: 'none',
  },
});

export default InputDesign;
