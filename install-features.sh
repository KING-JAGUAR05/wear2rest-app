#!/bin/bash

echo "🚀 Installing required dependencies for enhanced features..."

# Maps and Location
echo "📍 Installing Maps & Location packages..."
npx expo install react-native-maps
npx expo install expo-location

# Security
echo "🔒 Installing Security packages..."
npx expo install expo-secure-store
npx expo install expo-crypto

# Additional UI/UX
echo "🎨 Installing UI Enhancement packages..."
npx expo install react-native-blur

echo "✅ All dependencies installed successfully!"
echo ""
echo "Next steps:"
echo "1. Run: npm install"
echo "2. Run: npm run android"
