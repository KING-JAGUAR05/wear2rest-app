import React from 'react';
import { View, ScrollView, SafeAreaView, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Content } from '@builder.io/sdk-react-native';
import { Ionicons } from '@expo/vector-icons';
import { CUSTOM_COMPONENTS } from '../builder-registry';

// ✅ API Key
const BUILDER_API_KEY = "81d932b1515649c2a93d02e01b9030fe";

export default function BuilderPage({ route, navigation }) {
  // Default path if not provided
  const urlPath = route.params?.path || '/home'; 

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/*  Builder.io Content Renderer */}
        <Content
          model="page"
          apiKey={BUILDER_API_KEY}
          content={null} // Let SDK fetch based on query
          customComponents={CUSTOM_COMPONENTS}
          customQueries={{ 
            userAttributes: { 
              urlPath: urlPath 
            } 
          }}
          context={{ navigation: navigation }} 
        />

        {/* 👇 Debug/Fallback Footer (Styled) */}
        <View style={styles.footer}>
          <View style={styles.debugCard}>
            <Ionicons name="code-slash" size={24} color="#0da2e7" style={{ marginBottom: 10 }} />
            <Text style={styles.subText}>Builder Path: <Text style={{fontWeight: 'bold', color: '#fff'}}>{urlPath}</Text></Text>
            
            <Text style={styles.hintText}>
              If you don&apos;t see content above, publish a page at this path in Builder.io.
            </Text>
            
            <TouchableOpacity 
              style={styles.homeBtn} 
              onPress={() => navigation.navigate('Home')} // ✅ Fixed Route Name
            >
              <Text style={styles.btnText}>Return to Native Home</Text>
              <Ionicons name="arrow-forward" size={16} color="#0da2e7" style={{ marginLeft: 5 }} />
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Matches Dashboard Theme
  container: { flex: 1, backgroundColor: '#121418' }, 
  scroll: { flexGrow: 1 },
  
  footer: {
    marginTop: 50,
    padding: 20,
    alignItems: 'center',
    paddingBottom: 50
  },
  
  // Glassmorphism Debug Card
  debugCard: {
    backgroundColor: '#1e2229',
    width: '100%',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a2f38',
    borderStyle: 'dashed'
  },
  
  subText: { color: '#ccc', fontSize: 14, marginBottom: 5 },
  hintText: { color: '#666', textAlign: 'center', fontSize: 12, marginBottom: 20, lineHeight: 18 },
  
  homeBtn: { 
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(13, 162, 231, 0.1)', 
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#0da2e7'
  },
  btnText: { color: '#0da2e7', fontWeight: 'bold', fontSize: 14 }
});