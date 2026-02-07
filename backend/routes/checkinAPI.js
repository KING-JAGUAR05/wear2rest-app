// Backend API for Check-In System
// Stack: Node.js + Express + MongoDB

const express = require('express');
const router = express.Router();
const CheckIn = require('../models/CheckIn');
const User = require('../models/User');
const Location = require('../models/Location');

// ============================================
// 1. CHECK-IN ENDPOINTS
// ============================================

/**
 * @route   POST /api/checkin
 * @desc    Create a new check-in
 * @access  Private (requires auth token)
 */
router.post('/checkin', async (req, res) => {
  try {
    const { userId, locationId, qrCode, latitude, longitude } = req.body;

    // Verify QR code matches location
    const location = await Location.findById(locationId);
    if (!location || location.qrCode !== qrCode) {
      return res.status(400).json({ error: 'Invalid QR code' });
    }

    // Check for duplicate check-in (prevent spam)
    const recentCheckIn = await CheckIn.findOne({
      userId,
      locationId,
      createdAt: { $gte: new Date(Date.now() - 30 * 60 * 1000) } // 30 minutes
    });

    if (recentCheckIn) {
      return res.status(429).json({ error: 'Already checked in recently' });
    }

    // Calculate points (50-150 based on time and streak)
    const user = await User.findById(userId);
    const pointsEarned = calculatePoints(user);

    // Create check-in
    const checkIn = new CheckIn({
      userId,
      locationId,
      location: {
        type: 'Point',
        coordinates: [longitude, latitude]
      },
      pointsEarned,
      timestamp: new Date()
    });

    await checkIn.save();

    // Update user stats
    await updateUserStats(userId, pointsEarned);

    // Update location crowd count
    await Location.findByIdAndUpdate(locationId, {
      $inc: { currentVisitors: 1 }
    });

    res.json({
      success: true,
      checkIn,
      pointsEarned,
      newTotalPoints: user.points + pointsEarned
    });

  } catch (error) {
    console.error('Check-in error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * @route   GET /api/checkin/user/:userId
 * @desc    Get user's check-in history
 * @access  Private
 */
router.get('/checkin/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 20, skip = 0 } = req.query;

    const checkIns = await CheckIn.find({ userId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .populate('locationId', 'name image type');

    const totalCheckIns = await CheckIn.countDocuments({ userId });

    res.json({
      checkIns,
      total: totalCheckIns,
      hasMore: totalCheckIns > (parseInt(skip) + parseInt(limit))
    });

  } catch (error) {
    console.error('Get check-ins error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============================================
// 2. ANALYTICS ENDPOINTS
// ============================================

/**
 * @route   GET /api/analytics/location/:locationId
 * @desc    Get real-time crowd data for a location
 * @access  Public
 */
router.get('/analytics/location/:locationId', async (req, res) => {
  try {
    const { locationId } = req.params;

    // Count check-ins in last hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recentCheckIns = await CheckIn.countDocuments({
      locationId,
      createdAt: { $gte: oneHourAgo }
    });

    // Get location details
    const location = await Location.findById(locationId);

    // Calculate crowd percentage
    const crowdPercent = (recentCheckIns / location.maxCapacity) * 100;
    
    let crowdStatus, color;
    if (crowdPercent < 30) {
      crowdStatus = 'Low';
      color = '#22c55e'; // Green
    } else if (crowdPercent < 70) {
      crowdStatus = 'Medium';
      color = '#ffd60a'; // Yellow
    } else {
      crowdStatus = 'High';
      color = '#ff006e'; // Red
    }

    // Get hourly pattern (last 12 hours)
    const pattern = await getHourlyPattern(locationId, 12);

    res.json({
      locationId,
      locationName: location.name,
      currentVisitors: recentCheckIns,
      crowdPercent: Math.round(crowdPercent),
      crowdStatus,
      color,
      maxCapacity: location.maxCapacity,
      hourlyPattern: pattern,
      lastUpdated: new Date()
    });

  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * @route   GET /api/analytics/heatmap
 * @desc    Get heatmap data for all locations
 * @access  Public
 */
router.get('/analytics/heatmap', async (req, res) => {
  try {
    const locations = await Location.find({ active: true });
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

    const heatmapData = await Promise.all(
      locations.map(async (location) => {
        const checkInCount = await CheckIn.countDocuments({
          locationId: location._id,
          createdAt: { $gte: oneHourAgo }
        });

        const crowdPercent = (checkInCount / location.maxCapacity) * 100;
        
        let color;
        if (crowdPercent < 30) color = '#22c55e';
        else if (crowdPercent < 70) color = '#ffd60a';
        else color = '#ff006e';

        return {
          id: location._id,
          name: location.name,
          coordinates: location.coordinates,
          currentVisitors: checkInCount,
          crowdPercent: Math.round(crowdPercent),
          color
        };
      })
    );

    res.json({ locations: heatmapData });

  } catch (error) {
    console.error('Heatmap error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============================================
// 3. LEADERBOARD ENDPOINTS
// ============================================

/**
 * @route   GET /api/leaderboard
 * @desc    Get top users by points
 * @access  Public
 */
router.get('/leaderboard', async (req, res) => {
  try {
    const { limit = 50 } = req.query;

    const topUsers = await User.find()
      .select('name points totalCheckIns level')
      .sort({ points: -1 })
      .limit(parseInt(limit));

    res.json({ leaderboard: topUsers });

  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * @route   GET /api/leaderboard/user/:userId
 * @desc    Get user's rank
 * @access  Private
 */
router.get('/leaderboard/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Count users with more points
    const rank = await User.countDocuments({ points: { $gt: user.points } }) + 1;

    res.json({
      rank,
      points: user.points,
      totalCheckIns: user.totalCheckIns,
      level: user.level
    });

  } catch (error) {
    console.error('User rank error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============================================
// 4. REWARDS ENDPOINTS
// ============================================

/**
 * @route   POST /api/rewards/claim
 * @desc    Claim a reward
 * @access  Private
 */
router.post('/rewards/claim', async (req, res) => {
  try {
    const { userId, rewardId } = req.body;

    const user = await User.findById(userId);
    const reward = await Reward.findById(rewardId);

    if (!reward) {
      return res.status(404).json({ error: 'Reward not found' });
    }

    if (user.points < reward.pointsCost) {
      return res.status(400).json({ error: 'Insufficient points' });
    }

    // Deduct points
    user.points -= reward.pointsCost;
    user.claimedRewards.push({
      rewardId,
      claimedAt: new Date(),
      voucherCode: generateVoucherCode()
    });

    await user.save();

    res.json({
      success: true,
      newPoints: user.points,
      voucherCode: user.claimedRewards[user.claimedRewards.length - 1].voucherCode
    });

  } catch (error) {
    console.error('Claim reward error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function calculatePoints(user) {
  let basePoints = 50;
  
  // Streak bonus
  if (user.streak >= 7) basePoints += 50;
  else if (user.streak >= 3) basePoints += 25;
  
  // Level bonus
  basePoints += user.level * 5;
  
  // Random bonus (10-50)
  basePoints += Math.floor(Math.random() * 40) + 10;
  
  return Math.min(basePoints, 150); // Cap at 150
}

async function updateUserStats(userId, pointsEarned) {
  const user = await User.findById(userId);
  
  // Update points
  user.points += pointsEarned;
  user.totalCheckIns += 1;
  
  // Update streak
  const lastCheckIn = await CheckIn.findOne({ userId }).sort({ createdAt: -1 }).skip(1);
  if (lastCheckIn) {
    const hoursSinceLastCheckIn = (Date.now() - lastCheckIn.createdAt) / (1000 * 60 * 60);
    if (hoursSinceLastCheckIn < 48) {
      user.streak += 1;
    } else {
      user.streak = 1;
    }
  } else {
    user.streak = 1;
  }
  
  // Update level (every 500 points = 1 level)
  user.level = Math.floor(user.points / 500) + 1;
  
  await user.save();
}

async function getHourlyPattern(locationId, hours) {
  const pattern = [];
  
  for (let i = 0; i < hours; i++) {
    const startTime = new Date(Date.now() - (i + 1) * 60 * 60 * 1000);
    const endTime = new Date(Date.now() - i * 60 * 60 * 1000);
    
    const count = await CheckIn.countDocuments({
      locationId,
      createdAt: { $gte: startTime, $lt: endTime }
    });
    
    pattern.unshift(count);
  }
  
  return pattern;
}

function generateVoucherCode() {
  return 'W2R-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

module.exports = router;
