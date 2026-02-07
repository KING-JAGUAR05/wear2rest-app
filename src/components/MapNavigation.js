import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Platform,
  Linking,
  Alert,
  ActivityIndicator 
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../config/constants';

export default function MapNavigation({ destination, destinationCoords, onClose }) {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [distance, setDistance] = useState(null);
  const [duration, setDuration] = useState(null);
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const mapRef = useRef(null);

  // Get current location
  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Location permission is needed for navigation',
          [{ text: 'OK' }]
        );
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const currentCoords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      setCurrentLocation(currentCoords);
      
      // Calculate distance and route
      if (destinationCoords) {
        calculateRoute(currentCoords, destinationCoords);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Location Error:', error);
      Alert.alert('Error', 'Could not get your location');
      setLoading(false);
    }
  };

  // Calculate distance between two points (Haversine formula)
  const calculateDistance = (from, to) => {
    const R = 6371; // Earth radius in km
    const dLat = toRad(to.latitude - from.latitude);
    const dLon = toRad(to.longitude - from.longitude);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(from.latitude)) * Math.cos(toRad(to.latitude)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance.toFixed(2);
  };

  const toRad = (value) => {
    return (value * Math.PI) / 180;
  };

  const calculateRoute = (from, to) => {
    // Calculate straight-line distance
    const dist = calculateDistance(from, to);
    setDistance(dist);
    
    // Estimate duration (assuming average speed of 50 km/h)
    const estimatedDuration = (dist / 50) * 60; // in minutes
    setDuration(estimatedDuration.toFixed(0));

    // Create simple route line
    setRouteCoordinates([from, to]);

    // Fit map to show both markers
    if (mapRef.current) {
      mapRef.current.fitToCoordinates([from, to], {
        edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
        animated: true,
      });
    }
  };

  const openInGoogleMaps = () => {
    const url = Platform.select({
      ios: `maps://app?daddr=${destinationCoords.latitude},${destinationCoords.longitude}`,
      android: `google.navigation:q=${destinationCoords.latitude},${destinationCoords.longitude}&mode=d`,
    });

    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        // Fallback to browser
        Linking.openURL(
          `https://www.google.com/maps/dir/?api=1&destination=${destinationCoords.latitude},${destinationCoords.longitude}`
        );
      }
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Getting your location...</Text>
      </View>
    );
  }

  if (!currentLocation || !destinationCoords) {
    return (
      <View style={styles.errorContainer}>
        <MaterialIcons name="location-off" size={60} color="#ff6b6b" />
        <Text style={styles.errorText}>Location not available</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map View */}
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        {/* Current Location Marker */}
        <Marker
          coordinate={currentLocation}
          title="Your Location"
          pinColor={COLORS.primary}
        >
          <View style={styles.currentMarker}>
            <MaterialIcons name="my-location" size={24} color="white" />
          </View>
        </Marker>

        {/* Destination Marker */}
        <Marker
          coordinate={destinationCoords}
          title={destination}
          description="Destination"
        >
          <View style={styles.destinationMarker}>
            <MaterialIcons name="place" size={32} color="#ff4444" />
          </View>
        </Marker>

        {/* Route Line */}
        {routeCoordinates.length > 0 && (
          <Polyline
            coordinates={routeCoordinates}
            strokeWidth={4}
            strokeColor={COLORS.primary}
            lineDashPattern={[1]}
          />
        )}
      </MapView>

      {/* Info Card */}
      <View style={styles.infoCard}>
        <LinearGradient
          colors={['rgba(10, 23, 41, 0.95)', 'rgba(26, 42, 26, 0.95)']}
          style={styles.infoGradient}
        >
          <Text style={styles.destinationName}>{destination}</Text>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <MaterialIcons name="straighten" size={20} color={COLORS.primary} />
              <Text style={styles.statValue}>{distance} km</Text>
              <Text style={styles.statLabel}>Distance</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.statItem}>
              <MaterialIcons name="access-time" size={20} color={COLORS.accent} />
              <Text style={styles.statValue}>{duration} min</Text>
              <Text style={styles.statLabel}>Est. Time</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={openInGoogleMaps}
            style={styles.navigateButton}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              style={styles.navigateGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <MaterialIcons name="navigation" size={24} color="white" />
              <Text style={styles.navigateText}>Start Navigation</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Close Button */}
      <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
        <MaterialIcons name="close" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a2a1a',
  },
  loadingText: {
    color: '#aaa',
    marginTop: 15,
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a2a1a',
    padding: 20,
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 18,
    marginTop: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentMarker: {
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: 'white',
  },
  destinationMarker: {
    backgroundColor: 'white',
    padding: 5,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#ff4444',
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  infoGradient: {
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  destinationName: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  statLabel: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: 10,
  },
  navigateButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  navigateGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    gap: 10,
  },
  navigateText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 10,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
});
