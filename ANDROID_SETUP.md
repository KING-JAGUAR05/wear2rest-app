# Android Setup & Run Guide for Wear2Rest

## ✅ All Errors Fixed!

I've fixed all the errors in your codebase. Here's what was fixed:

### 🔧 Issues Resolved:

1. **Navigation Route Mismatch** - Fixed PackingScreen trying to navigate to 'MonitoringDashboard' when it should be 'NativeDashboard'
2. **BlackboxTerminal Errors** - Removed `getCurrentRoute()` which doesn't exist in React Navigation 
3. **Firebase Auth Persistence** - Added proper error handling for Android auth initialization
4. **BuilderPage API Key** - Added clear setup instructions and fallback UI when API key is missing
5. **HomeScreen Navigation** - Fixed place object structure passed to PackingScreen
6. **App.js Error Handling** - Added comprehensive error handling and loading states

---

## 🚀 How to Run on Android

### Prerequisites:
```bash
# Make sure you have Node.js installed
node --version  # Should be 16+ or 18+

# Install dependencies
npm install
```

### Method 1: Run with Expo Go (Easiest)
```bash
# Start the development server
npm start

# OR specifically for Android
npm run android
```

Then:
1. Install **Expo Go** app on your Android phone from Play Store
2. Scan the QR code shown in terminal
3. The app will load on your phone

### Method 2: Android Emulator
```bash
# Make sure Android Studio is installed with an emulator
# Then run:
npm run android
```

---

## 🔥 Important Configuration Steps

### 1. Builder.io API Key (Optional)
If you want to use Builder.io CMS features:

1. Go to [Builder.io](https://builder.io)
2. Sign up/Login
3. Go to Account → Organization
4. Copy your **Public API Key**
5. Open `src/screens/BuilderPage.js`
6. Replace `YOUR_PUBLIC_API_KEY_HERE` with your actual key

**Note:** The app will work without this - it will fallback to Native screens

### 2. Firebase Setup (Already Configured)
Your Firebase is already set up, but if you face issues:

1. Check `src/config/firebase.js` has correct credentials
2. Make sure Firebase project is active
3. Enable Email/Password authentication in Firebase Console

---

## 📱 Testing Navigation Flow

Once app is running, test this flow:

1. **Auth Screen** → Login/Sign up
2. **Home** → Shows places (fallback to NativeHome if Builder.io not configured)
3. **Click a Place** → PackingScreen opens
4. **Check all items** → "Start Journey" button appears
5. **Click Start Journey** → MonitoringDashboard opens

---

## 🐛 Common Android Issues & Fixes

### Issue: "Unable to resolve module"
**Fix:**
```bash
# Clear cache and reinstall
npm start -- --clear
# OR
rm -rf node_modules
npm install
```

### Issue: Firebase Auth Error on Android
**Fix:** Already handled in code with try-catch blocks. If persists:
```bash
# Make sure AsyncStorage is properly linked
npx expo install @react-native-async-storage/async-storage
```

### Issue: App crashes on startup
**Fix:** Check the error in terminal. Most common:
- Clear Metro bundler cache: `npm start -- --clear`
- Rebuild: Close app completely and `npm run android` again

### Issue: White screen after login
**Fix:** This is expected if Builder.io API key is not set. Click "Go to Native Home" button

### Issue: Navigation not working
**Fix:** All routes are now properly configured:
- `Home` → Builder.io home page
- `NativeHome` → Native React Native home
- `PackingScreen` → Packing list screen
- `NativeDashboard` → Monitoring dashboard
- `Auth` → Login/Signup

---

## 📦 Production Build

### Create APK for testing:
```bash
# Using EAS (Expo Application Services)
npx expo install eas-cli
eas build --platform android --profile preview
```

### Local APK build:
```bash
# Create standalone build
npx expo prebuild
cd android
./gradlew assembleRelease
# APK will be in: android/app/build/outputs/apk/release/
```

---

## 📝 File Structure Reference

```
wear2restnew/
├── App.js                          ✅ Fixed - Better error handling
├── src/
│   ├── screens/
│   │   ├── AuthScreen.js          ✅ Working
│   │   ├── HomeScreen.js          ✅ Fixed - Navigation params
│   │   ├── PackingScreen.js       ✅ Fixed - Route name
│   │   ├── MonitoringDashboardScreen.js ✅ Working
│   │   └── BuilderPage.js         ✅ Fixed - API key handling
│   ├── components/
│   │   ├── BuilderComponents.js   ✅ Working
│   │   ├── ParticleBackground.js  ✅ Working
│   │   ├── PackingItem.js         ✅ Working
│   │   └── BlackboxTerminal.js    ✅ Fixed - getCurrentRoute error
│   ├── config/
│   │   ├── firebase.js            ✅ Fixed - Better auth init
│   │   └── constants.js           ✅ Working
│   └── utils/
│       └── packingLogic.js        ✅ Working
└── components/
    └── InputDesign.tsx             ✅ New 3D component
```

---

## ✨ New Features Added

### 3D Animated Component (`components/InputDesign.tsx`)
A stunning dark blue gradient component with:
- 3D rotation animations
- Floating particles
- Pulsing glowing orbs
- Interactive button with spring physics
- Parallax info cards

Use it in any screen:
```javascript
import InputDesign from '../components/InputDesign';

<InputDesign />
```

---

## 🎯 Next Steps

1. **Run the app**: `npm run android`
2. **Test authentication**: Create account or login
3. **Test navigation**: Click through all screens
4. **Optional**: Add Builder.io API key for CMS features

---

## 💡 Tips for Smooth Development

- Keep Metro bundler running in one terminal
- Use `console.log()` for debugging
- Check terminal for error messages
- Use React Native Debugger for advanced debugging
- Test on real device for best performance

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the terminal output for errors
2. Verify all dependencies are installed: `npm install`
3. Clear cache: `npm start -- --clear`
4. Restart Metro bundler
5. Check Firebase Console for auth issues

---

**All systems are ready! Your app should now run smoothly on Android. 🚀**
