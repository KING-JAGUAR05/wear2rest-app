// MongoDB Models for Check-In System

const mongoose = require('mongoose');

// ============================================
// CHECK-IN MODEL
// ============================================

const CheckInSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true,
    index: true
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  pointsEarned: {
    type: Number,
    required: true,
    min: 0,
    max: 150
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  metadata: {
    deviceType: String,
    appVersion: String
  }
}, {
  timestamps: true
});

// Indexes for efficient queries
CheckInSchema.index({ userId: 1, createdAt: -1 });
CheckInSchema.index({ locationId: 1, createdAt: -1 });
CheckInSchema.index({ location: '2dsphere' }); // Geospatial index

const CheckIn = mongoose.model('CheckIn', CheckInSchema);

// ============================================
// USER MODEL
// ============================================

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  passwordHash: {
    type: String,
    required: true
  },
  points: {
    type: Number,
    default: 0,
    min: 0
  },
  level: {
    type: Number,
    default: 1,
    min: 1
  },
  totalCheckIns: {
    type: Number,
    default: 0
  },
  streak: {
    type: Number,
    default: 0
  },
  badges: [{
    name: String,
    earnedAt: Date,
    icon: String
  }],
  claimedRewards: [{
    rewardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Reward'
    },
    claimedAt: Date,
    voucherCode: String,
    used: {
      type: Boolean,
      default: false
    }
  }],
  preferences: {
    notifications: {
      type: Boolean,
      default: true
    },
    publicProfile: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
});

// Virtual for user rank (calculated on demand)
UserSchema.virtual('rank').get(async function() {
  return await User.countDocuments({ points: { $gt: this.points } }) + 1;
});

const User = mongoose.model('User', UserSchema);

// ============================================
// LOCATION MODEL
// ============================================

const LocationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    enum: ['HillStation', 'Beach', 'City', 'Adventure', 'Desert', 'Temple', 'Monument'],
    required: true
  },
  coordinates: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  address: {
    city: String,
    state: String,
    country: String,
    zipCode: String
  },
  qrCode: {
    type: String,
    unique: true,
    required: true
  },
  maxCapacity: {
    type: Number,
    required: true,
    default: 800
  },
  currentVisitors: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  price: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  features: [String],
  openingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String }
  }
}, {
  timestamps: true
});

// Geospatial index
LocationSchema.index({ coordinates: '2dsphere' });

const Location = mongoose.model('Location', LocationSchema);

// ============================================
// REWARD MODEL
// ============================================

const RewardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  pointsCost: {
    type: Number,
    required: true,
    min: 0
  },
  icon: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['discount', 'voucher', 'membership', 'activity'],
    required: true
  },
  terms: {
    type: String
  },
  validUntil: {
    type: Date
  },
  maxRedemptions: {
    type: Number
  },
  currentRedemptions: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  },
  partnerInfo: {
    name: String,
    logo: String,
    website: String
  }
}, {
  timestamps: true
});

const Reward = mongoose.model('Reward', RewardSchema);

// ============================================
// EXPORT MODELS
// ============================================

module.exports = {
  CheckIn,
  User,
  Location,
  Reward
};
