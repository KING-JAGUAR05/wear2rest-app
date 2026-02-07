const { execSync } = require('child_process');

console.log("🚀 Installing required dependencies for enhanced features...");

const runCommand = (command) => {
    try {
        execSync(command, { stdio: 'inherit' });
    } catch (error) {
        console.error(`❌ Failed to execute: ${command}`);
        process.exit(1);
    }
};

// Maps and Location
console.log("📍 Installing Maps & Location packages...");
runCommand('npx expo install react-native-maps');
runCommand('npx expo install expo-location');

// Security
console.log("🔒 Installing Security packages...");
runCommand('npx expo install expo-secure-store');
runCommand('npx expo install expo-crypto');

// Additional UI/UX
console.log("🎨 Installing UI Enhancement packages...");
runCommand('npx expo install react-native-blur');

console.log("✅ All dependencies installed successfully!");
console.log("");
console.log("Next steps:");
console.log("1. Run: npm install");
console.log("2. Run: npm run android");
