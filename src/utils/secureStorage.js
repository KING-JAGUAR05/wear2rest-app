import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Secure Storage Utility
 * Uses Expo SecureStore for encrypted storage on Android/iOS
 * Uses localStorage for Web (Not encrypted, but functional for dev)
 */
class SecureStorage {
  
  /**
   * Securely save data
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   */
  static async save(key, value) {
    try {
      const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
      
      if (Platform.OS === 'web') {
        localStorage.setItem(key, stringValue);
      } else {
        await SecureStore.setItemAsync(key, stringValue);
      }
    } catch (error) {
      console.error('SecureStorage Save Error:', error);
    }
  }

  /**
   * Retrieve data
   * @param {string} key 
   */
  static async get(key) {
    try {
      let result;
      
      if (Platform.OS === 'web') {
        result = localStorage.getItem(key);
      } else {
        result = await SecureStore.getItemAsync(key);
      }

      if (result) {
        try {
          return JSON.parse(result);
        } catch {
          return result; // Agar JSON nahi hai to string return karo
        }
      }
      return null;
    } catch (error) {
      console.error('SecureStorage Get Error:', error);
      return null;
    }
  }

  /**
   * Delete data
   * @param {string} key 
   */
  static async delete(key) {
    try {
      if (Platform.OS === 'web') {
        localStorage.removeItem(key);
      } else {
        await SecureStore.deleteItemAsync(key);
      }
    } catch (error) {
      console.error('SecureStorage Delete Error:', error);
    }
  }
}

export default SecureStorage;