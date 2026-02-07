# Wear2Rest 2.0 - Quick Start Script
# Use this for daily development after initial setup

Write-Host "🚀 Wear2Rest 2.0 - Quick Start" -ForegroundColor Cyan
Write-Host "==============================`n" -ForegroundColor Cyan

# Set Android SDK path
$env:ANDROID_SDK_ROOT = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"

# Check if emulator is running
Write-Host "📱 Checking emulator..." -ForegroundColor Yellow
$adbDevices = & "$env:ANDROID_SDK_ROOT\platform-tools\adb.exe" devices
$runningEmulator = $adbDevices | Select-String "emulator-\d+" -AllMatches

if (-not $runningEmulator) {
    Write-Host "   Starting Pixel_6 emulator..." -ForegroundColor White
    Start-Process -FilePath "$env:ANDROID_SDK_ROOT\emulator\emulator.exe" -ArgumentList "-avd", "Pixel_6" -WindowStyle Minimized
    Write-Host "   [*] Waiting 20 seconds for emulator..." -ForegroundColor White
    Start-Sleep -Seconds 20
}
else {
    Write-Host "   ✅ Emulator already running" -ForegroundColor Green
}

# Start Expo
Write-Host "`n📡 Starting Expo development server..." -ForegroundColor Yellow
npx expo start --dev-client --clear

Write-Host "`n✅ Done!" -ForegroundColor Green
