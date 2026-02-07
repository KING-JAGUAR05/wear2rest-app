# Wear2Rest 2.0 - Troubleshooting Guide

## 🚨 Common Issues and Solutions

### 1. **Emulator Won't Start**

**Problem:** `Medium_Phone_API_36.1` emulator crashes on startup

**Solutions:**
```powershell
# Option A: Use Pixel_6 emulator instead
$env:ANDROID_SDK_ROOT = "C:\Users\hp\AppData\Local\Android\Sdk"
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6

# Option B: Cold boot the problematic emulator
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Medium_Phone_API_36.1 -no-snapshot-load

# Option C: Create a new emulator with API 34 (more stable)
# Use Android Studio: Tools → Device Manager → Create Device
```

---

### 2. **JSON Syntax Error in app.json**

**Problem:** `Expected comma @[app.json:L73]`

**Solution:**
- The file has been fixed with proper formatting
- If error persists, validate JSON at https://jsonlint.com/
- Ensure no hidden characters (use UTF-8 encoding)

---

### 3. **Gradle Build Fails**

**Problem:** Android build fails with Gradle errors

**Solutions:**
```powershell
# Clean build cache
cd android
.\gradlew.bat clean

# Clean and rebuild
cd ..
npx expo prebuild --clean
npx expo run:android

# If still failing, delete android folder and rebuild
Remove-Item -Recurse -Force android
npx expo prebuild
npx expo run:android
```

---

### 4. **Metro Bundler Port Conflict**

**Problem:** `Port 8081 is already in use`

**Solutions:**
```powershell
# Option A: Use different port
npx expo start --port 8082

# Option B: Kill process using port 8081
Get-Process -Id (Get-NetTCPConnection -LocalPort 8081).OwningProcess | Stop-Process -Force

# Option C: Use the quick-start script (handles this automatically)
.\quick-start.ps1
```

---

### 5. **ADB Device Not Found**

**Problem:** `adb devices` shows no devices

**Solutions:**
```powershell
# Restart ADB server
$env:ANDROID_SDK_ROOT = "C:\Users\hp\AppData\Local\Android\Sdk"
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe kill-server
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe start-server

# Check devices again
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe devices
```

---

### 6. **App Crashes on Launch**

**Problem:** App builds successfully but crashes immediately

**Solutions:**
```powershell
# Check logs
npx expo start --dev-client
# Then press 'j' to open debugger

# Clear cache and rebuild
npx expo start --clear
npx expo run:android --no-build-cache

# Check for missing dependencies
npm install
npx expo install --check
```

---

### 7. **Duplicate libc++_shared.so Error**

**Problem:** Build fails with "More than one file was found with OS independent path"

**Solution:**
- Already fixed in `app.json` with `packagingOptions`
- If error persists, verify `app.json` has:
```json
"expo-build-properties": {
  "android": {
    "packagingOptions": {
      "pickFirst": [
        "lib/x86/libc++_shared.so",
        "lib/x86_64/libc++_shared.so",
        "lib/armeabi-v7a/libc++_shared.so",
        "lib/arm64-v8a/libc++_shared.so"
      ]
    }
  }
}
```

---

### 8. **Environment Variables Not Set**

**Problem:** `PUBLIC_BUILDER_KEY` not found

**Solution:**
```powershell
# Check .env file exists
Get-Content .env

# Should contain:
# PUBLIC_BUILDER_KEY=your_key_here

# If missing, create it:
"PUBLIC_BUILDER_KEY=your_key_here" | Out-File -FilePath .env -Encoding UTF8
```

---

## 🛠️ Quick Commands Reference

### Check System Status
```powershell
# List available emulators
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -list-avds

# Check running devices
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe devices

# Check running processes
Get-Process | Where-Object {$_.ProcessName -like "*emulator*"}
```

### Development Commands
```powershell
# Start development server
npx expo start --dev-client

# Build and run on Android
npx expo run:android

# Clear cache and start fresh
npx expo start --clear

# Prebuild native code
npx expo prebuild --clean
```

### Emulator Management
```powershell
# Start specific emulator
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6

# Start with cold boot
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6 -no-snapshot-load

# Start with wipe data
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6 -wipe-data
```

---

## 📋 Recommended Workflow

### First Time Setup
1. Run `.\setup-and-run.ps1`
2. Wait for emulator to boot completely
3. Wait for app to build and install
4. App should launch automatically

### Daily Development
1. Run `.\quick-start.ps1`
2. Make your code changes
3. Press 'r' in Metro bundler to reload
4. Press 'Ctrl+C' to stop when done

---

## 🆘 Still Having Issues?

1. **Check logs:** Look at Metro bundler output for errors
2. **Restart everything:**
   ```powershell
   # Kill all processes
   Get-Process | Where-Object {$_.ProcessName -like "*node*" -or $_.ProcessName -like "*emulator*"} | Stop-Process -Force
   
   # Start fresh
   .\quick-start.ps1
   ```
3. **Nuclear option (last resort):**
   ```powershell
   # Delete everything and start over
   Remove-Item -Recurse -Force node_modules, android, .expo
   npm install
   npx expo prebuild
   npx expo run:android
   ```

---

## ✅ Success Indicators

You know everything is working when:
- ✅ Emulator shows Android home screen
- ✅ Metro bundler shows "Bundling complete"
- ✅ App icon appears in emulator
- ✅ App launches without crashes
- ✅ You can see your app's UI

---

**Last Updated:** 2026-01-13
**Wear2Rest Version:** 2.0.0
