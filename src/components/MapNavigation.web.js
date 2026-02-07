import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MapNavigation() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Map Navigation is available on mobile app only.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1a1a1a'
  },
  text: {
    color: '#888',
    fontSize: 14
  }
});
