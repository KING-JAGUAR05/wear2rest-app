import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from "firebase/firestore"; // ✅ Added Firestore Import
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAV2eXKFW6U5lphjZkDBxJnXLF2aG8Wtvc",
  authDomain: "wear2rest.firebaseapp.com",
  projectId: "wear2rest",
  storageBucket: "wear2rest.firebasestorage.app",
  messagingSenderId: "426878839480",
  appId: "1:426878839480:web:2ed9f5522eaf0f5917e24d"
};

// Initialize Firebase app (Singleton pattern)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth with Persistence (Keeps user logged in)
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} catch (error) {
  // If auth is already initialized, get the existing instance
  auth = getAuth(app);
}

// ✅ Initialize Firestore Database
const db = getFirestore(app);

// ✅ Export 'db' so SafetyScreen can use it
export { auth, db };
export default app;

export function Dummy() {
  return null;
}