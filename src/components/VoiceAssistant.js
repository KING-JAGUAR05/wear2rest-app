import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal, TextInput,
  ActivityIndicator, Linking, Keyboard, ScrollView, Alert
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ALL_PLACES } from '../data/placeData';

// ✅ SPEECH (Talking) Enabled
import * as Speech from 'expo-speech';
import { useNavigation } from '@react-navigation/native'; // ✅ Import Navigation Hook

// Mock Voice object (STT requires native build)
const Voice = {
  isAvailable: () => Promise.resolve(false),
  start: () => Promise.resolve(),
  stop: () => Promise.resolve(),
  destroy: () => Promise.resolve(),
  removeAllListeners: () => { },
};

const VoiceAssistant = ({ onAction }) => { // onAction might be deprecated if we use navigation directly
  const navigation = useNavigation(); // ✅ Get Navigation
  const [modalVisible, setModalVisible] = useState(false);
  const [inputText, setInputText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [memory, setMemory] = useState({ city: null });
  const [language, setLanguage] = useState('en-IN'); // 'en-IN' or 'hi-IN'

  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Hi Traveler! 🌍 How can I help you today?' }
  ]);

  const scrollViewRef = useRef();

  // --- 🗣️ SPEAKING LOGIC ---
  const speak = (text) => {
    Speech.stop();
    Speech.speak(text, { language: language, pitch: 1.0, rate: 0.9 });
  };

  useEffect(() => {
    if (modalVisible) {
      if (messages.length === 1) {
         // Greeting speak logic if needed
      }
    } else {
      Speech.stop();
    }
  }, [modalVisible]);

  // --- LOGIC ---
  const handleManualSend = (textOverride) => {
    const textToProcess = textOverride || inputText;
    if (!textToProcess.trim()) return;

    const userMsg = textToProcess;
    setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
    setInputText('');
    setProcessing(true);
    Keyboard.dismiss();

    const command = userMsg.toLowerCase();

    // LANGUAGE DICTIONARY
    const isHindi = language === 'hi-IN';
    const RESPONSES = {
       greeting: isHindi ? "Namaste! 🙏 Bataiye, kahan ghoomne chalna hai?" : "Hello! 👋 Where would you like to go today?",
       ok: isHindi ? "Samajh gaya! 🚀" : "Got it! 🚀",
       weather: isHindi ? "Mausam check kar raha hoon..." : "Checking weather...",
       askCity: isHindi ? "Konsi city ke liye?" : "Which city?",
       hotels: isHindi ? "Top hotels dikha raha hoon... 🏨" : "Showing top hotels... 🏨",
       plan: isHindi ? "Trip plan bana raha hoon... 🗺️" : "Generating trip plan... 🗺️",
       ready: isHindi ? "Bas 2 second mein! ⚡" : "Ready in a second! ⚡",
       unknown: isHindi ? "Maaf kijiye, main samjha nahi." : "Sorry, I didn't get that."
    };

    setTimeout(() => {
      setProcessing(false);
      let botResponse = "";
      let foundPlace = ALL_PLACES.find(p => command.includes(p.title.split(',')[0].toLowerCase()));
      
      // Smart City Extraction if not found in ALL_PLACES
      let targetInfo = foundPlace ? foundPlace.title : null; 
      if (!targetInfo) {
          // Attempt to find city name in "Plan X"
          const planMatch = command.match(/plan (?:trip to )?(.+)/);
          if (planMatch) targetInfo = planMatch[1];
      }
      
      if (foundPlace) setMemory({ city: foundPlace });
      const activeCity = foundPlace || memory.city;
      const targetPlaceName = targetInfo || activeCity?.title;

      if (command.match(/\b(hi|hello|hey|hola|namaste)\b/)) {
        botResponse = RESPONSES.greeting;
      }
      else if (command.includes('plan') && targetPlaceName) {
          // ✅ AUTO-NAVIGATION TO TRIP PLANNER
          botResponse = isHindi 
              ? `${targetPlaceName} ka plan bana raha hoon... Chaliye! 🗺️`
              : `Creating adventure plan for ${targetPlaceName}... Let's go! 🗺️`;
          
          setModalVisible(false); // Close Chat
          navigation.navigate('TripPlanning', { targetPlace: targetPlaceName }); // Navigate
      }
      else if (activeCity && (command.includes('sab') || command.includes('all') || command.includes('everything'))) {
        botResponse = `${RESPONSES.ok} ${activeCity.title}`;
        Linking.openURL(`https://www.google.com/search?q=weather+${activeCity.title.split(',')[0]}`);
      }
      else if (command.includes('weather') || command.includes('mausam')) {
        if (targetPlaceName) {
          botResponse = `${RESPONSES.weather} ${targetPlaceName} 🌤️`;
          navigation.navigate('WeatherMonitor', { place: activeCity || { title: targetPlaceName } });
          setModalVisible(false);
        } else {
          botResponse = RESPONSES.askCity;
        }
      }
      else if (command.includes('hotel')) {
        if (targetPlaceName) {
          botResponse = `${RESPONSES.hotels} ${targetPlaceName}`;
           // Could navigate to a hotel screen if we had one
        } else {
          botResponse = RESPONSES.askCity;
        }
      }
      else if (command.includes('plan')) {
         // Missing city
         botResponse = RESPONSES.askCity;
      }
      else if (foundPlace) {
         botResponse = isHindi 
            ? `Badhiya jagah hai! ${foundPlace.title}. Weather dikhaun ya Plan banau?`
            : `Great choice! ${foundPlace.title}. Should I check Weather or make a Plan?`;
      }
      else {
        botResponse = RESPONSES.unknown;
      }

      setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
      speak(botResponse); 

    }, 800); // Slightly faster response
  };

  const toggleLanguage = () => {
     setLanguage(prev => {
        const newLang = prev === 'en-IN' ? 'hi-IN' : 'en-IN';
        Alert.alert("Language Changed", newLang === 'hi-IN' ? "Hindi (हिन्दी) Selected" : "English Selected");
        return newLang;
     });
  };

  return (
    <>
      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <LinearGradient colors={['#a855f7', '#ec4899']} style={styles.gradient}>
          <Ionicons name="chatbubble-ellipses" size={28} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            <View style={styles.header}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={styles.botIcon}>
                  <MaterialCommunityIcons name="robot-excited" size={24} color="#FFF" />
                </View>
                <View>
                  <Text style={styles.title}>Travel AI</Text>
                  <Text style={styles.status}>
                    {language === 'en-IN' ? "English" : "Hindi (हिन्दी)"} ● Online
                  </Text>
                </View>
              </View>
              
              <View style={{flexDirection:'row', gap:10}}>
                  <TouchableOpacity onPress={toggleLanguage} style={styles.langBtn}>
                      <Text style={styles.langText}>{language === 'en-IN' ? 'HI' : 'EN'}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <Ionicons name="close" size={24} color="#94a3b8" />
                  </TouchableOpacity>
              </View>
            </View>

            <ScrollView
              style={styles.chatArea}
              contentContainerStyle={{ paddingBottom: 20 }}
              ref={scrollViewRef}
              onContentSizeChange={() => scrollViewRef.current.scrollToEnd({ animated: true })}
            >
              {messages.map((msg, index) => (
                <View key={index} style={[
                  styles.msgRow,
                  msg.type === 'user' ? styles.msgRowUser : styles.msgRowBot
                ]}>
                  {msg.type === 'bot' && (
                    <View style={styles.tinyIcon}>
                      <MaterialCommunityIcons name="robot" size={14} color="#FFF" />
                    </View>
                  )}
                  <View style={[
                    styles.msgBubble,
                    msg.type === 'user' ? styles.userBubble : styles.botBubble
                  ]}>
                    <Text style={[styles.msgText, msg.type === 'bot' && { color: '#e2e8f0' }]}>{msg.text}</Text>
                  </View>
                </View>
              ))}
              {processing && (
                <View style={styles.msgRowBot}>
                  <ActivityIndicator size="small" color="#a855f7" style={{ marginLeft: 10 }} />
                </View>
              )}
            </ScrollView>

            <View style={styles.inputWrapper}>

              {/* Fake Mic for Expo Go (warns user) */}
              <TouchableOpacity
                style={styles.micBtn}
                onPress={() => Alert.alert("Voice Input", "Speaking requires 'Development Build'. \nPlease type your command or upgrade app.")}
              >
                <Ionicons name="mic-outline" size={24} color="#a855f7" />
              </TouchableOpacity>

              <TextInput
                style={styles.input}
                placeholder={language === 'hi-IN' ? "Yahan likhein..." : "Type here..."}
                placeholderTextColor="#64748b"
                value={inputText}
                onChangeText={setInputText}
                onSubmitEditing={() => handleManualSend(inputText)}
              />

              <TouchableOpacity style={styles.sendBtn} onPress={() => handleManualSend(inputText)}>
                <Ionicons name="send" size={18} color="#FFF" />
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  floatingBtn: {
    position: 'absolute', bottom: 120, right: 25, width: 65, height: 65,
    borderRadius: 35, elevation: 20, shadowColor: '#a855f7', shadowOpacity: 0.8, shadowRadius: 15, zIndex: 9999,
    backgroundColor: '#000'
  },
  gradient: { flex: 1, borderRadius: 35, alignItems: 'center', justifyContent: 'center' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '90%', height: '60%', backgroundColor: '#0f172a', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 20, elevation: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)' },
  botIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#a855f7', alignItems: 'center', justifyContent: 'center' },
  title: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  status: { color: '#4ade80', fontSize: 10, fontWeight: 'bold' },
  chatArea: { flex: 1 },
  msgRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'flex-end' },
  msgRowUser: { justifyContent: 'flex-end' },
  msgRowBot: { justifyContent: 'flex-start' },
  tinyIcon: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 8 },
  msgBubble: { padding: 12, borderRadius: 16, maxWidth: '80%' },
  botBubble: { backgroundColor: 'rgba(30, 41, 59, 0.8)', borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: '#a855f7', borderBottomRightRadius: 4 },
  msgText: { color: '#FFF', fontSize: 14, lineHeight: 20 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)' },
  micBtn: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: 'rgba(168, 85, 247, 0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  micActive: { backgroundColor: '#ef4444', borderColor: '#ef4444', elevation: 10 },
  input: { flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 25, paddingHorizontal: 20, color: '#FFF', height: 50, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  sendBtn: { width: 50, height: 50, backgroundColor: '#22d3ee', borderRadius: 25, alignItems: 'center', justifyContent: 'center' },
  langBtn: {
      paddingHorizontal: 12, paddingVertical: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)'
  },
  langText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});

export default VoiceAssistant;