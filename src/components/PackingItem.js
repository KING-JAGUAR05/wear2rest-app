import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function PackingItem({ item, onToggle }) {
  return (
    <TouchableOpacity onPress={onToggle} style={[styles.item, item.packed && styles.itemPacked]}>
      <View style={styles.row}>
        <MaterialIcons 
          name={item.packed ? "check-circle" : "radio-button-unchecked"} 
          size={24} 
          color={item.packed ? "#4CAF50" : "#ccc"} 
        />
        <View style={{ marginLeft: 15 }}>
          <Text style={[styles.name, item.packed && styles.textPacked]}>{item.name}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', padding: 15, backgroundColor: '#333', marginBottom: 10, borderRadius: 10 },
  itemPacked: { backgroundColor: '#222', opacity: 0.7 },
  row: { flexDirection: 'row', alignItems: 'center' },
  name: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  textPacked: { textDecorationLine: 'line-through', color: '#888' },
  category: { color: '#888', fontSize: 12 }
});