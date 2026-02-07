# Wear2Rest 2.0 - Development Build Installation Guide

## Problem
You're getting this error:
```
CommandError: No development build (com.wear2rest.app) for this project is installed.
```

This means you need to build and install the development client app on your emulator.

## Why This Happens
Your app uses custom native modules:
- `@react-native-voice/voice` - Voice commands
- `expo-location` - Location services  
- `expo-build-properties` - Custom build configuration

These require a **development build**, not Expo Go.

## Solutions

### Option 1: Use EAS Build (Recommended - Cloud Build) ⭐

This builds your app in the cloud, avoiding local Gradle issues.

#### Step 1: Install EAS CLI
```bash
npm install -g eas-cli
```

#### Step 2: Login to Expo
```bash
eas login
```

#### Step 3: Configure EAS
```bash
eas build:configure
```

#### Step 4: Build for Android (Development)
```bash
eas build --profile development --platform android
```

#### Step 5: Install on Emulator
Once the build completes, download the APK and install:
```bash
adb install path/to/downloaded.apk
```

---

### Option 2: Local Build (If Gradle Issues Resolved)

#### Step 1: Clean Everything
```powershell
# Stop all processes
Get-Process | Where-Object {$_.ProcessName -like "*node*" -or $_.ProcessName -like "*gradle*"} | Stop-Process -Force

# Delete build folders
Remove-Item -Recurse -Force android, node_modules, .expo
```

#### Step 2: Reinstall
```bash
npm install
npx expo prebuild --clean
```

#### Step 3: Build and Run
```bash
npx expo run:android
```

---

### Option 3: Use Expo Go (Limited - Won't Work for This App)

**NOT RECOMMENDED** for this app because it uses custom native modules.

But if you want to test basic features:
```bash
npx expo start
```
Then scan QR code with Expo Go app.

**Note:** Voice commands, location, and other native features won't work.

---

### Option 4: Pre-built APK (Quick Test)

If someone has already built the app, you can install the APK directly:

```powershell
# Install APK on emulator
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe install path\to\app.apk

# Then start Metro bundler
npx expo start --dev-client
```

---

## Recommended Workflow

### For Development (Best Option)

1. **Use EAS Build** to create development build (one time)
2. **Install APK** on emulator
3. **Use Metro bundler** for hot reload during development

```bash
# One-time setup
eas build --profile development --platform android
adb install downloaded.apk

# Daily development
npx expo start --dev-client
```

### Why EAS Build is Better

✅ **No local Gradle issues** - Builds in cloud  
✅ **Consistent builds** - Same environment every time  
✅ **Faster** - Parallel builds, cached dependencies  
✅ **Easy sharing** - Download link for team  

---

## Current Issue: Gradle Build Failing

Your local Gradle build is failing at the configuration stage. This could be due to:

1. **Java version mismatch**
2. **Gradle cache corruption**
3. **Android SDK issues**
4. **Network/firewall blocking Gradle downloads**

### Quick Fix Attempts

#### Fix 1: Clear Gradle Cache
```powershell
Remove-Item -Recurse -Force $env:USERPROFILE\.gradle\caches
cd android
.\gradlew.bat clean --refresh-dependencies
```

#### Fix 2: Check Java Version
```bash
java -version
# Should be Java 17 or 11
```

#### Fix 3: Update Gradle Wrapper
```powershell
cd android
.\gradlew.bat wrapper --gradle-version 8.10.2
```

---

## What I Recommend

### Immediate Solution:
**Use EAS Build** - It's the most reliable way to get a development build.

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build
eas build --profile development --platform android --local
```

The `--local` flag builds on your machine but uses Docker, avoiding Gradle issues.

### Long-term Solution:
Fix the local Gradle setup for faster iteration:

1. Ensure Java 17 is installed
2. Clear Gradle caches
3. Update Android SDK tools
4. Configure proper environment variables

---

## Next Steps

1. **Choose Option 1 (EAS Build)** for quickest results
2. Install the built APK on your emulator
3. Run `npx expo start --dev-client`
4. Your app will connect to Metro bundler

---

**Created:** 2026-01-13  
**Issue:** No development build installed  
**Solution:** Use EAS Build or fix local Gradle setup
