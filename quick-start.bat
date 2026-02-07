@echo off
REM Wear2Rest 2.0 - Quick Start (Batch Version)
echo.
echo ================================
echo  Wear2Rest 2.0 - Quick Start
echo ================================
echo.

REM Set Android SDK paths
set ANDROID_SDK_ROOT=C:\Users\hp\AppData\Local\Android\Sdk
set ANDROID_HOME=C:\Users\hp\AppData\Local\Android\Sdk

echo [1/3] Checking emulator...
"%ANDROID_SDK_ROOT%\platform-tools\adb.exe" devices | findstr "emulator" >nul
if errorlevel 1 (
    echo    Starting Pixel_6 emulator...
    start "" "%ANDROID_SDK_ROOT%\emulator\emulator.exe" -avd Pixel_6
    echo    Waiting 20 seconds for emulator to boot...
    timeout /t 20 /nobreak >nul
) else (
    echo    Emulator already running
)

echo.
echo [2/3] Starting Expo development server...
echo.
npx expo start --dev-client --clear

echo.
echo [3/3] Done!
pause
