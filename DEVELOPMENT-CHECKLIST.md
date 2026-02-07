# Wear2Rest 2.0 - Development Checklist

## ✅ Initial Setup (One-time)

- [ ] Install Node.js (v18+)
- [ ] Install Android Studio
- [ ] Install Android SDK
- [ ] Create Android emulator (Pixel_6 recommended)
- [ ] Clone repository
- [ ] Run `npm install`
- [ ] Create `.env` file with `PUBLIC_BUILDER_KEY`
- [ ] Run `.\setup-and-run.ps1`
- [ ] Verify app launches successfully

## 📋 Daily Development Workflow

### Starting Development
- [ ] Open terminal in project directory
- [ ] Run `.\quick-start.ps1` or `.\quick-start.bat`
- [ ] Wait for emulator to boot (if not already running)
- [ ] Wait for Metro bundler to start
- [ ] Verify app loads in emulator

### Making Changes
- [ ] Make code changes in your editor
- [ ] Press `r` in Metro bundler to reload
- [ ] Check for errors in Metro bundler output
- [ ] Test changes in emulator
- [ ] Check console logs for warnings

### Before Committing
- [ ] Run `npm run lint` to check for errors
- [ ] Test all modified features
- [ ] Ensure no console errors
- [ ] Verify app builds: `npx expo run:android`
- [ ] Update documentation if needed
- [ ] Commit with descriptive message

## 🔍 Pre-Release Checklist

### Code Quality
- [ ] All linting errors resolved
- [ ] No console.log statements in production code
- [ ] All TODO comments addressed
- [ ] Code properly commented
- [ ] No unused imports or variables

### Testing
- [ ] App launches without crashes
- [ ] All screens accessible
- [ ] Navigation works correctly
- [ ] Voice commands functional
- [ ] Location services working
- [ ] Weather data loading
- [ ] Authentication flow tested
- [ ] Packing list features working
- [ ] Health monitoring functional

### Performance
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] Fast screen transitions
- [ ] Optimized images
- [ ] Efficient API calls

### Configuration
- [ ] `app.json` properly configured
- [ ] All permissions declared
- [ ] Version number updated
- [ ] Bundle identifier correct
- [ ] Icons and splash screens set

### Build
- [ ] `npx expo prebuild --clean` succeeds
- [ ] `npx expo run:android` succeeds
- [ ] APK builds successfully
- [ ] App installs on device
- [ ] App runs on physical device

## 🐛 Debugging Checklist

### When App Crashes
- [ ] Check Metro bundler for errors
- [ ] Check emulator logcat: `adb logcat`
- [ ] Clear cache: `npx expo start --clear`
- [ ] Rebuild: `npx expo run:android`
- [ ] Check for missing dependencies

### When Build Fails
- [ ] Clean Gradle: `cd android && .\gradlew.bat clean`
- [ ] Delete android folder: `Remove-Item -Recurse -Force android`
- [ ] Prebuild: `npx expo prebuild --clean`
- [ ] Check `app.json` for syntax errors
- [ ] Verify all dependencies installed

### When Emulator Issues
- [ ] Try different emulator (Pixel_6)
- [ ] Cold boot: `-no-snapshot-load`
- [ ] Wipe data: `-wipe-data`
- [ ] Restart ADB: `adb kill-server && adb start-server`
- [ ] Create new emulator

## 📦 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Version number incremented
- [ ] Changelog updated
- [ ] README updated
- [ ] Environment variables documented
- [ ] API keys secured

### Android Deployment
- [ ] Build APK: `npx expo build:android`
- [ ] Test APK on device
- [ ] Generate signed APK
- [ ] Upload to Play Store (if applicable)
- [ ] Update store listing

### Post-Deployment
- [ ] Monitor crash reports
- [ ] Check user feedback
- [ ] Monitor performance metrics
- [ ] Plan next iteration

## 🔧 Maintenance Checklist

### Weekly
- [ ] Update dependencies: `npm update`
- [ ] Check for security vulnerabilities: `npm audit`
- [ ] Review open issues
- [ ] Test on latest Android version

### Monthly
- [ ] Update Expo SDK (if available)
- [ ] Review and optimize performance
- [ ] Clean up unused code
- [ ] Update documentation

### Quarterly
- [ ] Major dependency updates
- [ ] Security audit
- [ ] Performance optimization
- [ ] Feature planning

## 📝 Notes

- Always test on both emulator and physical device
- Keep Metro bundler terminal visible for errors
- Use `npx expo start --clear` when in doubt
- Check TROUBLESHOOTING.md for common issues
- Document any new issues you encounter

---

**Last Updated:** 2026-01-13  
**Version:** 2.0.0
