# 🎮 Gamified Check-In System - Complete Setup Guide

## 🎯 **What You've Got:**

A complete **crowdsourced footfall analytics system** where users become your data collectors through gamification!

---

## ✨ **Features Implemented:**

### **1. Floating Check-In Button (HomeScreen)**
- ✅ Pulsing gold gradient FAB button
- ✅ QR code scan icon
- ✅ Smooth animations
- ✅ Easy access from home

### **2. Check-In Screen (`CheckInScreen.js`)**
- ✅ QR code scanner with camera permissions
- ✅ Points system (50-150 points per check-in)
- ✅ Level & badges progression
- ✅ Streak tracking (daily check-ins)
- ✅ Leaderboard with rankings
- ✅ Rewards marketplace

### **3. Backend API (`backend/routes/checkinAPI.js`)**
- ✅ Check-in creation & validation
- ✅ Real-time crowd analytics
- ✅ Heatmap data generation
- ✅ Leaderboard rankings
- ✅ Rewards system

### **4. Database Models (`backend/models/CheckIn.js`)**
- ✅ CheckIn model with geolocation
- ✅ User model with points & levels
- ✅ Location model with QR codes
- ✅ Reward model for marketplace

### **5. QR Code Generator (`backend/utils/qrCodeGenerator.js`)**
- ✅ Unique QR codes for each location
- ✅ Verification system
- ✅ Batch generation support
- ✅ CLI script ready

---

## 🚀 **Setup Instructions:**

### **Step 1: Install Backend Dependencies**

```bash
# Navigate to backend folder
cd "c:/wear2rest 2.0/Wear2RestNew/backend"

# Install dependencies
npm install

# This installs:
# - express (API framework)
# - mongoose (MongoDB driver)
# - qrcode (QR code generation)
# - cors, dotenv, bcryptjs, jsonwebtoken
```

### **Step 2: Generate QR Codes**

```bash
# Run QR code generator
npm run generate-qr

# This will:
# 1. Generate QR codes for all sample locations
# 2. Save PNG files to backend/public/qrcodes/
# 3. Save JSON manifest to qr_codes.json
# 4. Print data URLs to console
```

**Output:**
```
🎨 Generating QR Codes for Check-In Locations...

✅ Generated QR code for: Manali
✅ Generated QR code for: Rishikesh
✅ Generated QR code for: Goa Beach
✅ Generated QR code for: Jaipur City Palace
✅ Generated QR code for: Kerala Backwaters

✅ QR Code Generation Complete!
Total: 5
Success: 5
Failed: 0

📁 Results saved to: backend/public/qrcodes/qr_codes.json
```

### **Step 3: Setup MongoDB**

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# Windows: https://www.mongodb.com/try/download/community

# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Add to `.env` file

### **Step 4: Configure Environment**

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wear2rest
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### **Step 5: Start Backend Server**

```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

**Server running at:** `http://localhost:5000`

---

## 📱 **Frontend Setup (Already Done!):**

### **Files Created/Modified:**
```
✅ src/screens/CheckInScreen.js      (New check-in interface)
✅ src/screens/HomeScreen.js          (Added FAB button)
✅ App.js                              (Added route)
```

### **Dependencies (Already in package.json):**
```json
{
  "expo-barcode-scanner": "~13.8.1",  // QR code scanning
  "expo-linear-gradient": "~13.0.2",  // Gradients
  "@expo/vector-icons": "^14.0.3"     // Icons
}
```

---

## 🎨 **Testing the QR Codes:**

### **1. Access Generated QR Codes:**

After running `npm run generate-qr`, you'll find:

**Location:**
```
backend/public/qrcodes/
├── qr_1_timestamp.png       (Manali QR code)
├── qr_2_timestamp.png       (Rishikesh QR code)
├── qr_3_timestamp.png       (Goa Beach QR code)
├── qr_4_timestamp.png       (Jaipur QR code)
├── qr_5_timestamp.png       (Kerala QR code)
└── qr_codes.json            (QR data manifest)
```

### **2. Test Scanning:**

**Option A: On Real Device (Best)**
1. Open Wear2Rest app
2. Tap floating "Check-In" button
3. Scan QR code from generated PNG
4. Get instant points!

**Option B: Emulator Testing**
1. Display QR code on phone/tablet screen
2. Scan with emulator camera

**Option C: Manual Check-In**
1. Tap "Quick Check-In at Current Location"
2. Earn points without QR code

---

## 📊 **API Endpoints:**

### **Check-In Endpoints:**
```
POST   /api/checkin                    Create check-in
GET    /api/checkin/user/:userId       Get user's check-ins
```

### **Analytics Endpoints:**
```
GET    /api/analytics/location/:id     Real-time crowd data
GET    /api/analytics/heatmap          All locations heatmap
```

### **Leaderboard Endpoints:**
```
GET    /api/leaderboard                Top 50 users
GET    /api/leaderboard/user/:userId   User's rank
```

### **Rewards Endpoints:**
```
POST   /api/rewards/claim              Claim reward
GET    /api/rewards                    List rewards
```

---

## 🎮 **How It Works:**

### **User Flow:**
```
1. User arrives at Manali
2. Opens Wear2Rest app
3. Taps floating "Check-In" button
4. Scans Manali QR code
5. Earns 75 points + animation 🎉
6. Points update in real-time
7. Streak counter increments
8. Leaderboard rank updates
```

### **Data Flow:**
```
Mobile App → Backend API → MongoDB
     ↓
Analytics Dashboard ← Crowd Data
     ↓
TourismAnalyticsScreen shows live heatmap
```

---

## 🎁 **Rewards System:**

### **Available Rewards:**
```
1. 10% Off Hotel Booking     500 points
2. Free Meal Voucher          750 points
3. Adventure Activity Pass   1000 points
4. Premium Membership        2000 points
```

### **How to Claim:**
1. Tap gift icon in header
2. View rewards list
3. Tap "Claim" on available reward
4. Get voucher code via email

---

## 🔥 **Points Calculation:**

```javascript
Base Points: 50

Bonuses:
+ Streak (7+ days):  +50 points
+ Streak (3-6 days): +25 points
+ User Level:        +5 points per level
+ Random Bonus:      +10-50 points

Maximum: 150 points per check-in
```

---

## 📈 **Crowd Analytics:**

### **Color Coding:**
```
🟢 Green  (Quiet):     0-30% capacity
🟡 Yellow (Moderate): 30-70% capacity
🔴 Red    (Crowded):  70-100% capacity
```

### **Data Updates:**
- Check-ins counted in last 60 minutes
- Heatmap refreshes every 5 seconds
- Analytics available via API

---

## 🧪 **Testing Checklist:**

### **Frontend:**
- [ ] FAB button appears on HomeScreen
- [ ] Tapping FAB navigates to CheckIn screen
- [ ] QR scanner requests camera permission
- [ ] Scanning QR code shows success animation
- [ ] Points update correctly
- [ ] Leaderboard displays rankings
- [ ] Rewards modal opens
- [ ] Manual check-in works

### **Backend:**
- [ ] Server starts without errors
- [ ] MongoDB connection successful
- [ ] QR codes generated
- [ ] API endpoints respond
- [ ] Check-in creates database entry
- [ ] Points calculated correctly
- [ ] Analytics data accurate

---

## 🐛 **Troubleshooting:**

### **QR Codes Not Generating:**
```bash
# Make sure qrcode package is installed
npm install qrcode

# Check Node version (needs 14+)
node --version

# Run with verbose logging
npm run generate-qr --verbose
```

### **Camera Permission Denied:**
```javascript
// In CheckInScreen.js, add permission request on mount
useEffect(() => {
  (async () => {
    const { status } = await BarCodeScanner.requestPermissionsAsync();
    setHasPermission(status === 'granted');
  })();
}, []);
```

### **Backend Not Starting:**
```bash
# Check if MongoDB is running
mongod --version

# Check environment variables
cat .env

# Try different port
PORT=3000 npm start
```

---

## 🚀 **Next Steps & Enhancements:**

### **Optional Features:**
1. **Push Notifications** - Alert users of nearby check-in opportunities
2. **Social Sharing** - Share check-ins on social media
3. **Photo Uploads** - Add photos with check-ins
4. **Friend System** - See friends' check-ins
5. **Challenges** - Weekly/monthly check-in challenges
6. **Geo-fencing** - Auto-check-in when near location
7. **AI Predictions** - ML-based crowd predictions
8. **Partner Integration** - Hotel/restaurant partnerships

---

## 📞 **Support:**

**Issues? Check:**
1. All dependencies installed?
2. MongoDB running?
3. Environment variables set?
4. Correct Node version (14+)?
5. Port not already in use?

---

## 🎉 **You're All Set!**

Your gamified check-in system is ready to turn users into crowd data collectors! 🎮📊

Run the app, scan some QR codes, and watch the magic happen! ✨

---

**Happy Coding!** 🚀
