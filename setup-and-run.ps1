# Wear2Rest 2.0 - Complete Setup and Run Script
# This script handles all necessary setup and runs the app on Android emulator

Write-Host "🚀 Wear2Rest 2.0 - Setup and Run Script" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Set Android SDK path
$env:ANDROID_SDK_ROOT = "C:\Users\hp\AppData\Local\Android\Sdk"
$env:ANDROID_HOME = "C:\Users\hp\AppData\Local\Android\Sdk"

# Step 1: Check if Node modules are installed
Write-Host "📦 Step 1: Checking dependencies..." -ForegroundColor Yellow
if (-not (Test-Path "node_modules")) {
    Write-Host "   Installing dependencies..." -ForegroundColor White
    npm install
}
else {
    Write-Host "   ✅ Dependencies already installed" -ForegroundColor Green
}

# Step 2: Check Android SDK
Write-Host "`n🔧 Step 2: Checking Android SDK..." -ForegroundColor Yellow
if (Test-Path $env:ANDROID_SDK_ROOT) {
    Write-Host "   ✅ Android SDK found at: $env:ANDROID_SDK_ROOT" -ForegroundColor Green
}
else {
    Write-Host "   ❌ Android SDK not found!" -ForegroundColor Red
    Write-Host "   Please install Android Studio and SDK" -ForegroundColor Red
    exit 1
}

# Step 3: Check available emulators
Write-Host "`n📱 Step 3: Checking Android emulators..." -ForegroundColor Yellow
$emulators = & "$env:ANDROID_SDK_ROOT\emulator\emulator.exe" -list-avds
if ($emulators) {
    Write-Host "   ✅ Available emulators:" -ForegroundColor Green
    $emulators | ForEach-Object { Write-Host "      - $_" -ForegroundColor White }
}
else {
    Write-Host "   ❌ No emulators found!" -ForegroundColor Red
    Write-Host "   Please create an emulator in Android Studio" -ForegroundColor Red
    exit 1
}

# Step 4: Check if emulator is already running
Write-Host "`n🎮 Step 4: Checking emulator status..." -ForegroundColor Yellow
$adbDevices = & "$env:ANDROID_SDK_ROOT\platform-tools\adb.exe" devices
$runningEmulator = $adbDevices | Select-String "emulator-\d+" -AllMatches

if ($runningEmulator) {
    Write-Host "   ✅ Emulator already running" -ForegroundColor Green
}
else {
    Write-Host "   Starting emulator (Pixel_6)..." -ForegroundColor White
    Start-Process -FilePath "$env:ANDROID_SDK_ROOT\emulator\emulator.exe" -ArgumentList "-avd", "Pixel_6" -WindowStyle Minimized
    Write-Host "   [*] Waiting for emulator to boot (30 seconds)..." -ForegroundColor White
    Start-Sleep -Seconds 30
}

# Step 5: Wait for device to be ready
Write-Host "`n⏳ Step 5: Waiting for device to be ready..." -ForegroundColor Yellow
$maxAttempts = 12
$attempt = 0
$deviceReady = $false

while ($attempt -lt $maxAttempts -and -not $deviceReady) {
    $attempt++
    $bootComplete = & "$env:ANDROID_SDK_ROOT\platform-tools\adb.exe" shell getprop sys.boot_completed 2>$null
    if ($bootComplete -eq "1") {
        $deviceReady = $true
        Write-Host "   ✅ Device is ready!" -ForegroundColor Green
    }
    else {
        Write-Host "   [*] Attempt $attempt/$maxAttempts - Device still booting..." -ForegroundColor White
        Start-Sleep -Seconds 5
    }
}

if (-not $deviceReady) {
    Write-Host "   ⚠️  Device not ready yet, but continuing..." -ForegroundColor Yellow
}

# Step 6: Clean and prebuild
Write-Host "`n🔨 Step 6: Preparing native Android project..." -ForegroundColor Yellow
Write-Host "   Running expo prebuild..." -ForegroundColor White
$prebuildProcess = Start-Process -FilePath "npx" -ArgumentList "expo", "prebuild", "--clean" -NoNewWindow -PassThru -Wait
if ($prebuildProcess.ExitCode -eq 0) {
    Write-Host "   ✅ Prebuild completed successfully" -ForegroundColor Green
}
else {
    Write-Host "   ⚠️  Prebuild had issues, but continuing..." -ForegroundColor Yellow
}

# Step 7: Start Metro bundler
Write-Host "`n📡 Step 7: Starting Metro bundler..." -ForegroundColor Yellow
Write-Host "   Starting on port 8081..." -ForegroundColor White
Start-Process -FilePath "npx" -ArgumentList "expo", "start", "--dev-client", "--clear", "--port", "8081" -WindowStyle Normal

Write-Host "`n[*] Waiting for Metro bundler to start (10 seconds)..." -ForegroundColor White
Start-Sleep -Seconds 10

# Step 8: Build and install app
Write-Host "`n📲 Step 8: Building and installing app on emulator..." -ForegroundColor Yellow
Write-Host "   This may take several minutes..." -ForegroundColor White
Write-Host "   Running: npx expo run:android" -ForegroundColor White

# Run the build in a new window so user can see progress
Start-Process -FilePath "npx" -ArgumentList "expo", "run:android" -WindowStyle Normal

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`n📋 Summary:" -ForegroundColor Cyan
Write-Host "   - Metro bundler is running on port 8081" -ForegroundColor White
Write-Host "   - Android build is in progress" -ForegroundColor White
Write-Host "   - App will launch automatically when build completes" -ForegroundColor White
Write-Host "`n💡 Tips:" -ForegroundColor Cyan
Write-Host "   - Press 'r' in Metro bundler to reload" -ForegroundColor White
Write-Host "   - Press 'Ctrl+C' in Metro bundler to stop" -ForegroundColor White
Write-Host "   - Check emulator window for app launch" -ForegroundColor White
Write-Host "`n🎉 Happy coding!" -ForegroundColor Green
