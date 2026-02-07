# 🎒 Wear2Rest 2.0

A comprehensive travel companion app built with React Native and Expo, featuring AI-powered packing assistance, trip planning, health monitoring, and real-time weather updates.

## ✨ Features

- 🎒 **Smart Packing Assistant** - AI-powered packing list generator
- 🗺️ **Trip Planning** - Plan your trips with weather forecasts
- 💪 **Health Monitoring** - Track your health metrics during travel
- 🎤 **Voice Commands** - Control the app with your voice
- 🌤️ **Weather Integration** - Real-time weather updates
- 🔐 **Secure Authentication** - Firebase authentication
- 🎨 **Beautiful UI** - Modern, nature-inspired design

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Android Studio** with Android SDK
- **Android Emulator** (Pixel_6 recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "wear2rest 2.0/Wear2RestNew"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```
   PUBLIC_BUILDER_KEY=your_key_here
   ```

4. **Run the app**

   **Option A: Automated Setup (Recommended for first time)**
   ```powershell
   .\setup-and-run.ps1
   ```

   **Option B: Quick Start (For daily development)**
   ```powershell
   .\quick-start.ps1
   ```

   **Option C: Manual Setup**
   ```bash
   # Start emulator
   $env:ANDROID_SDK_ROOT = "C:\Users\hp\AppData\Local\Android\Sdk"
   C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -avd Pixel_6

   # In another terminal, start Expo
   npx expo start --dev-client
   ```

## 📱 Available Emulators

- **Pixel_6** (Recommended - Most stable)
- **Medium_Phone_API_36.1** (May have issues)

To list all available emulators:
```powershell
C:\Users\hp\AppData\Local\Android\Sdk\emulator\emulator.exe -list-avds
```

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Start with cache cleared
npx expo start --clear

# Build for Android
npx expo run:android

# Build for iOS (macOS only)
npx expo run:ios

# Run linter
npm run lint

# Prebuild native code
npx expo prebuild --clean
```

## 📁 Project Structure

```
Wear2RestNew/
├── src/
│   ├── screens/          # App screens
│   │   ├── AuthScreen.js
│   │   ├── HomeScreen.js
│   │   ├── PackingScreen.js
│   │   ├── TripPlanningScreen.js
│   │   ├── MonitoringDashboardScreen.js
│   │   ├── EnhancedMonitoringScreen.js
│   │   └── ProfileScreen.js
│   └── ...
├── components/           # Reusable components
├── assets/              # Images, fonts, etc.
├── App.js               # Main app entry point
├── app.json             # Expo configuration
├── package.json         # Dependencies
├── setup-and-run.ps1    # Automated setup script
├── quick-start.ps1      # Quick start script
└── TROUBLESHOOTING.md   # Troubleshooting guide
```

## 🔧 Configuration

### app.json Highlights

- **Expo SDK:** 54.0.31
- **React Native:** 0.81.5
- **Kotlin Version:** 1.9.0
- **Plugins:**
  - expo-router
  - expo-location
  - @react-native-voice/voice
  - expo-build-properties

### Key Dependencies

- **Navigation:** @react-navigation/native, @react-navigation/native-stack
- **UI:** expo-linear-gradient, expo-blur, lucide-react-native
- **Maps:** react-native-maps
- **Charts:** react-native-chart-kit
- **Voice:** @react-native-voice/voice
- **Firebase:** firebase ^12.7.0

## 🐛 Troubleshooting

Having issues? Check our comprehensive troubleshooting guide:

```bash
# View troubleshooting guide
cat TROUBLESHOOTING.md
```

### Common Issues

1. **Emulator won't start** → Use `Pixel_6` emulator instead
2. **Port conflict** → Metro bundler will auto-select available port
3. **Build fails** → Run `npx expo prebuild --clean`
4. **App crashes** → Check Metro bundler logs

## 📝 Scripts

### setup-and-run.ps1
Complete automated setup including:
- Dependency installation
- Emulator management
- Native project prebuild
- Metro bundler startup
- App deployment

### quick-start.ps1
Quick daily development workflow:
- Check/start emulator
- Start Expo dev server

## 🎨 Themes

The app features beautiful nature-inspired themes:
- **Forest Theme** - Deep greens and earth tones
- **Nature Theme** - Vibrant natural colors
- **Dark Mode** - Sleek dark interface

## 🔐 Security

- Firebase authentication
- Secure storage with expo-secure-store
- Location permissions properly configured
- Microphone permissions for voice commands

## 📱 Permissions

### Android
- `ACCESS_COARSE_LOCATION` - Weather updates
- `ACCESS_FINE_LOCATION` - Precise location
- `INTERNET` - API calls
- `RECORD_AUDIO` - Voice commands

### iOS
- Location When In Use
- Microphone Access
- Speech Recognition

## 🚢 Deployment

### Building APK
```bash
npx expo build:android
```

### Building for EAS
```bash
eas build --platform android
```

## 📊 Performance

- **Kotlin 1.9.0** for better Android performance
- **Hermes Engine** enabled
- **Optimized bundle size** with proper packaging options

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Expo team for the amazing framework
- React Native community
- All contributors

## 📞 Support

For support, email support@wear2rest.com or open an issue in the repository.

---

**Version:** 2.0.0  
**Last Updated:** 2026-01-13  
**Status:** ✅ Active Development

## 🎯 Roadmap

- [ ] iOS support
- [ ] Offline mode
- [ ] Social features
- [ ] Trip sharing
- [ ] Advanced analytics
- [ ] Multi-language support

---

Made with ❤️ for travelers worldwide 🌍
