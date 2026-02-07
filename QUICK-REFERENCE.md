# 🎯 Wear2Rest 2.0 - Quick Reference Guide

## 🚀 Getting Started (Choose One)

### Option 1: Automated Setup (First Time) ⭐ RECOMMENDED
```powershell
.\setup-and-run.ps1
```
**What it does:**
- ✅ Checks all dependencies
- ✅ Starts emulator automatically
- ✅ Builds native Android project
- ✅ Launches Metro bundler
- ✅ Installs app on emulator

**Time:** ~5-10 minutes

---

### Option 2: Quick Start (Daily Use)
```powershell
# PowerShell
.\quick-start.ps1

# OR Batch file
.\quick-start.bat
```
**What it does:**
- ✅ Starts emulator if needed
- ✅ Launches Expo dev server

**Time:** ~1-2 minutes

---

### Option 3: Manual (Advanced Users)
```powershell
# Terminal 1: Start emulator
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6

# Terminal 2: Start Expo
npx expo start --dev-client
```

---

## 📱 Current Status

### ✅ What's Working
- ✅ **Emulator:** Pixel_6 (emulator-5554)
- ✅ **Metro Bundler:** Running on port 8082
- ✅ **ADB Connection:** Active
- ✅ **Configuration:** app.json fixed
- ✅ **Dependencies:** Installed

### 📋 System Info
- **Android SDK:** `C:\Users\hp\AppData\Local\Android\Sdk`
- **Project:** `c:\wear2rest 2.0\Wear2RestNew`
- **Expo SDK:** 54.0.31
- **React Native:** 0.81.5
- **Kotlin:** 1.9.0

---

## 🛠️ Common Commands

### Development
```bash
# Start dev server
npx expo start

# Start with cleared cache
npx expo start --clear

# Start dev client
npx expo start --dev-client

# Build for Android
npx expo run:android

# Prebuild native code
npx expo prebuild --clean
```

### Emulator Management
```powershell
# List emulators
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -list-avds

# Start Pixel_6
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6

# Check connected devices
C:\Users\hp\AppData\Local\Android\Sdk\platform-tools\adb.exe devices
```

### Troubleshooting
```bash
# Clean build
cd android
.\gradlew.bat clean

# Restart ADB
adb kill-server
adb start-server

# Nuclear option
Remove-Item -Recurse -Force node_modules, android, .expo
npm install
npx expo prebuild
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Complete project documentation |
| `TROUBLESHOOTING.md` | Common issues and solutions |
| `DEVELOPMENT-CHECKLIST.md` | Development workflow checklists |
| `IMPLEMENTATION-SUMMARY.md` | What was implemented today |
| `QUICK-REFERENCE.md` | This file - quick commands |

---

## 🎨 App Features

- 🎒 **Packing Assistant** - AI-powered packing lists
- 🗺️ **Trip Planning** - Weather-integrated planning
- 💪 **Health Monitoring** - Track health metrics
- 🎤 **Voice Commands** - Voice-controlled interface
- 🌤️ **Weather** - Real-time weather updates
- 🔐 **Authentication** - Secure Firebase auth

---

## 🐛 Quick Fixes

### App Won't Start
```bash
npx expo start --clear
```

### Build Fails
```bash
npx expo prebuild --clean
npx expo run:android
```

### Emulator Issues
```powershell
# Use Pixel_6 instead of Medium_Phone_API_36.1
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6
```

### Port Conflict
```bash
# Metro will auto-select available port
npx expo start
```

---

## ⌨️ Metro Bundler Shortcuts

While Metro is running:
- **`r`** - Reload app
- **`m`** - Toggle menu
- **`d`** - Open developer menu
- **`j`** - Open debugger
- **`Ctrl+C`** - Stop server

---

## 📊 Project Structure

```
Wear2RestNew/
├── 📱 App.js                    # Main entry point
├── 📁 src/
│   └── screens/                 # All app screens
├── 📁 components/               # Reusable components
├── 📁 assets/                   # Images, fonts
├── ⚙️ app.json                  # Expo config
├── 📦 package.json              # Dependencies
├── 🚀 setup-and-run.ps1         # Full setup script
├── ⚡ quick-start.ps1            # Quick start script
└── 📚 Documentation files
```

---

## ✅ Success Checklist

You know everything is working when:
- ✅ Emulator shows Android home screen
- ✅ Metro bundler shows "Bundling complete"
- ✅ No red errors in terminal
- ✅ App icon appears in emulator
- ✅ App launches and shows UI

---

## 🆘 Need Help?

1. **Check logs** - Look at Metro bundler output
2. **Read docs** - Check `TROUBLESHOOTING.md`
3. **Restart** - Run `.\quick-start.ps1`
4. **Clean build** - Run `npx expo prebuild --clean`

---

## 🎯 Next Steps

1. ✅ **Setup Complete** - You're ready to code!
2. 📝 **Make Changes** - Edit files in `src/`
3. 🔄 **Reload** - Press `r` in Metro bundler
4. 🧪 **Test** - Verify in emulator
5. 💾 **Commit** - Save your work

---

**Quick Start:** `.\quick-start.ps1`  
**Full Setup:** `.\setup-and-run.ps1`  
**Help:** Check `TROUBLESHOOTING.md`

---

Made with ❤️ for Wear2Rest 2.0  
**Last Updated:** 2026-01-13
