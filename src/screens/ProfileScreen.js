import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
  SafeAreaView,
  Modal,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import * as SMS from 'expo-sms';
import { Linking } from 'react-native';

export default function ProfileScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  
  // User Profile State
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    bloodGroup: '',
    allergies: '',
    emergencyContacts: []
  });

  // Edit State (Temporary holder)
  const [tempProfile, setTempProfile] = useState({});
  
  // Add Contact Modal State
  const [modalVisible, setModalVisible] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', number: '' });

  // Load Data on Mount
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedProfile = await AsyncStorage.getItem('user_profile');
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      } else {
        // If no profile, maybe prompt user?
        setEditing(true); // Auto-open edit mode if empty
      }
    } catch (error) {
      console.error('Failed to load profile', error);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(tempProfile));
      setProfile(tempProfile);
      setEditing(false);
      Alert.alert("Success", "Profile Updated Successfully! 🎒");
    } catch (error) {
      Alert.alert("Error", "Failed to save profile.");
    }
  };

  const startEditing = () => {
    setTempProfile({ ...profile });
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
  };

  // --- Safety Features ---

  const addEmergencyContact = async () => {
    if (!newContact.name || !newContact.number) {
      Alert.alert("Missing Info", "Please enter both name and number.");
      return;
    }
    
    const updatedContacts = [...(profile.emergencyContacts || []), newContact];
    const updatedProfile = { ...profile, emergencyContacts: updatedContacts };
    
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(updatedProfile));
      setProfile(updatedProfile);
      setModalVisible(false);
      setNewContact({ name: '', number: '' });
      // Also update temp if editing
      if (editing) setTempProfile({ ...tempProfile, emergencyContacts: updatedContacts });
    } catch (error) {
      Alert.alert("Error", "Could not save contact.");
    }
  };

  const removeContact = async (index) => {
    const updatedContacts = profile.emergencyContacts.filter((_, i) => i !== index);
    const updatedProfile = { ...profile, emergencyContacts: updatedContacts };
    
    try {
      await AsyncStorage.setItem('user_profile', JSON.stringify(updatedProfile));
      setProfile(updatedProfile);
      if (editing) setTempProfile({ ...tempProfile, emergencyContacts: updatedContacts });
    } catch (error) {
      Alert.alert("Error", "Could not delete contact.");
    }
  };

  const callContact = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  const sendSOS = async () => {
    if (!profile.emergencyContacts || profile.emergencyContacts.length === 0) {
      Alert.alert("No Contacts", "Please add emergency contacts first!");
      return;
    }

    Alert.alert("Sending SOS", "Fetching location and preparing message...");

    try {
      // 1. Get Location
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access to share coordinates.');
        return;
      }
      
      let loc = await Location.getCurrentPositionAsync({});
      const mapLink = `https://www.google.com/maps/search/?api=1&query=${loc.coords.latitude},${loc.coords.longitude}`;
      const message = `SOS! I need help. My location: ${mapLink}`;

      // 2. Prepare Recipients
      const recipients = profile.emergencyContacts.map(c => c.number);

      // 3. Send SMS
      const isAvailable = await SMS.isAvailableAsync();
      if (isAvailable) {
        await SMS.sendSMSAsync(recipients, message);
      } else {
        Alert.alert("SMS Unavailable", "Cannot send SMS from this device.");
      }

    } catch (error) {
      Alert.alert("Error", "Failed to send SOS: " + error.message);
    }
  };

  // --- UI Components ---

  const renderField = (label, key, placeholder, keyboardType='default') => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {editing ? (
        <TextInput
          style={styles.input}
          value={tempProfile[key]}
          onChangeText={(text) => setTempProfile({...tempProfile, [key]: text})}
          placeholder={placeholder}
          placeholderTextColor="#666"
          keyboardType={keyboardType}
        />
      ) : (
        <Text style={styles.fieldValue}>{profile[key] || "Not Set"}</Text>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#bef264" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient colors={['#022c22', '#064e3b']} style={StyleSheet.absoluteFill} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <MaterialIcons name="arrow-back" size={24} color="#bef264" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>EXPLORER PROFILE 🏕️</Text>
          <TouchableOpacity onPress={editing ? saveProfile : startEditing}>
             <Ionicons name={editing ? "checkmark-circle" : "create-outline"} size={28} color="#bef264" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.card}>
           <LinearGradient colors={['rgba(6, 78, 59, 0.6)', 'rgba(6, 95, 70, 0.4)']} style={styles.cardGradient}>
              <View style={styles.avatarRow}>
                 <View style={styles.avatar}>
                    <FontAwesome5 name="user-astronaut" size={32} color="#022c22" />
                 </View>
                 <View style={{flex: 1}}>
                    {editing ? (
                       <TextInput 
                          style={styles.nameInput}
                          value={tempProfile.name}
                          onChangeText={(t) => setTempProfile({...tempProfile, name: t})}
                          placeholder="Your Name"
                          placeholderTextColor="#fff"
                       />
                    ) : (
                        <Text style={styles.userName}>{profile.name || "Explorer"}</Text>
                    )}
                    <Text style={styles.userRole}>Level 1 Adventurer</Text>
                 </View>
              </View>
           </LinearGradient>
        </View>

        {/* Personal Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>PERSONAL DETAILS 📋</Text>
          {renderField("Phone Number", "phone", "+1234567890", "phone-pad")}
          {renderField("Blood Group", "bloodGroup", "e.g. O+", "default")}
          {renderField("Medical Conditions / Allergies", "allergies", "e.g. Penicillin allergy", "default")}
        </View>

        {/* Safety Section */}
        <View style={styles.section}>
           <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15}}>
              <Text style={styles.sectionHeader}>SAFETY & SOS 🚨</Text>
              <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addBtn}>
                 <Ionicons name="add" size={20} color="#022c22" />
                 <Text style={styles.addBtnText}>Add Contact</Text>
              </TouchableOpacity>
           </View>
           
           {/* SOS Button */}
           <TouchableOpacity onPress={sendSOS} style={styles.sosButton}>
              <LinearGradient colors={['#ef4444', '#b91c1c']} style={styles.sosGradient}>
                 <MaterialCommunityIcons name="alert-octagon" size={30} color="white" />
                 <Text style={styles.sosText}>SEND SOS</Text>
                 <Text style={styles.sosSubtext}>(Loc + SMS to All Contacts)</Text>
              </LinearGradient>
           </TouchableOpacity>

           {/* Contacts List */}
           {profile.emergencyContacts?.length > 0 ? (
              profile.emergencyContacts.map((contact, index) => (
                 <View key={index} style={styles.contactCard}>
                    <View style={styles.contactInfo}>
                       <Text style={styles.contactName}>{contact.name}</Text>
                       <Text style={styles.contactNumber}>{contact.number}</Text>
                    </View>
                    <View style={styles.contactActions}>
                       <TouchableOpacity onPress={() => callContact(contact.number)} style={styles.actionBtn}>
                          <Ionicons name="call" size={20} color="#bef264" />
                       </TouchableOpacity>
                       <TouchableOpacity onPress={() => removeContact(index)} style={[styles.actionBtn, {backgroundColor: 'rgba(239, 68, 68, 0.2)'}]}>
                          <Ionicons name="trash" size={20} color="#ef4444" />
                       </TouchableOpacity>
                    </View>
                 </View>
              ))
           ) : (
             <Text style={styles.emptyText}>No emergency contacts added yet.</Text>
           )}
        </View>

        {editing && (
            <View style={styles.editActions}>
                <TouchableOpacity onPress={cancelEditing} style={styles.cancelBtn}>
                    <Text style={styles.cancelText}>Cancel Changes</Text>
                </TouchableOpacity>
            </View>
        )}

      </ScrollView>

      {/* Add Contact Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
             <Text style={styles.modalTitle}>Add Safety Contact</Text>
             
             <Text style={styles.label}>Name</Text>
             <TextInput 
                style={styles.modalInput}
                value={newContact.name}
                onChangeText={(t) => setNewContact({...newContact, name: t})}
                placeholder="Mom, Dad, etc."
                placeholderTextColor="#999"
             />

             <Text style={styles.label}>Phone Number</Text>
             <TextInput 
                style={styles.modalInput}
                value={newContact.number}
                onChangeText={(t) => setNewContact({...newContact, number: t})}
                placeholder="+1 234..."
                placeholderTextColor="#999"
                keyboardType="phone-pad"
             />

             <View style={styles.modalButtons}>
                <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalCancel}>
                   <Text style={{color: '#fff'}}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={addEmergencyContact} style={styles.modalSave}>
                   <Text style={{color: '#022c22', fontWeight: 'bold'}}>Save Contact</Text>
                </TouchableOpacity>
             </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#022c22' },
  center: { justifyContent: 'center', alignItems: 'center' },
  scrollContent: { padding: 20 },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#fff',
    letterSpacing: 1
  },
  backBtn: {
    padding: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8
  },

  // Card
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 25,
    borderWidth: 1,
    borderColor: 'rgba(190, 242, 100, 0.3)'
  },
  cardGradient: {
    padding: 20,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#bef264',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff'
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff'
  },
  userRole: {
    color: '#bef264',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2
  },
  nameInput: {
      fontSize: 22,
      fontWeight: 'bold',
      color: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#bef264',
      paddingVertical: 2
  },

  // Sections
  section: {
    marginBottom: 30
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '900',
    color: '#bef264',
    marginBottom: 15,
    letterSpacing: 1,
    textTransform: 'uppercase'
  },
  fieldContainer: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  fieldLabel: {
    color: '#86efac',
    fontSize: 12,
    marginBottom: 5
  },
  fieldValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500'
  },
  input: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    borderBottomWidth: 1,
    borderBottomColor: '#bef264',
    paddingVertical: 2
  },

  // Buttons
  addBtn: {
     flexDirection: 'row',
     alignItems: 'center',
     backgroundColor: '#bef264',
     paddingHorizontal: 10,
     paddingVertical: 5,
     borderRadius: 15,
     gap: 5
  },
  addBtnText: {
     color: '#022c22',
     fontWeight: 'bold',
     fontSize: 12
  },
  sosButton: {
     borderRadius: 16,
     overflow: 'hidden',
     marginBottom: 15,
     elevation: 5
  },
  sosGradient: {
     padding: 15,
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'center',
     gap: 10
  },
  sosText: {
    color: 'white',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1
  },
  sosSubtext: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10
  },

  // Contact List
  contactCard: {
     flexDirection: 'row',
     justifyContent: 'space-between',
     alignItems: 'center',
     backgroundColor: 'rgba(255,255,255,0.05)',
     padding: 15,
     borderRadius: 12,
     marginBottom: 10
  },
  contactName: {
     color: 'white',
     fontWeight: 'bold',
     fontSize: 16
  },
  contactNumber: {
     color: '#ccc',
     fontSize: 14
  },
  contactActions: {
     flexDirection: 'row',
     gap: 10
  },
  actionBtn: {
     padding: 8,
     backgroundColor: 'rgba(190, 242, 100, 0.1)',
     borderRadius: 8
  },
  emptyText: {
      color: '#666',
      textAlign: 'center',
      marginTop: 10,
      fontStyle: 'italic'
  },

  // Edit Actions
  editActions: {
      marginTop: 20,
      alignItems: 'center'
  },
  cancelBtn: {
      padding: 10
  },
  cancelText: {
      color: '#ef4444',
      textDecorationLine: 'underline'
  },

  // Modal
  modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.8)',
      justifyContent: 'center',
      padding: 20
  },
  modalContent: {
      backgroundColor: '#064e3b',
      padding: 25,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#bef264'
  },
  modalTitle: {
      color: '#fff',
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 20,
      textAlign: 'center'
  },
  label: {
      color: '#86efac',
      marginBottom: 8,
      marginLeft: 4
  },
  modalInput: {
      backgroundColor: 'rgba(0,0,0,0.3)',
      color: '#fff',
      padding: 15,
      borderRadius: 12,
      marginBottom: 20,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.1)'
  },
  modalButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10
  },
  modalCancel: {
      padding: 15,
      flex: 1,
      alignItems: 'center'
  },
  modalSave: {
      backgroundColor: '#bef264',
      padding: 15,
      borderRadius: 12,
      flex: 1,
      alignItems: 'center',
      marginLeft: 10
  }
});