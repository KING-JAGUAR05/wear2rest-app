import { useState, useEffect } from 'react';

// 🕒 Current Time (Reference)
const NOW = new Date();
const ONE_HOUR_AGO = new Date(NOW.getTime() - 60 * 60 * 1000); // 1 hour ago
const ONE_MONTH_AGO = new Date(NOW.getTime() - 30 * 24 * 60 * 60 * 1000); // 1 month ago

const useSafetyData = () => {
  const [liveAlerts, setLiveAlerts] = useState([]);
  const [pastStats, setPastStats] = useState({ safetyScore: 100, riskLevel: 'Safe' });

  // 🛠️ MOCK DATABASE FUNCTION (Simulating Firebase Query)
  const fetchSafetyData = async () => {
    
    // --- STEP 1: Fetch All Data (Simulated) ---
    // In a real app, this would be: const querySnapshot = await getDocs(collection(db, "incidents"));
    const allIncidents = [
      { id: 1, type: 'Theft', title: 'Pickpocket Reported', time: new Date(NOW.getTime() - 1000 * 60 * 5), level: 'High', dist: '500m' }, // 5 min ago (LIVE)
      { id: 2, type: 'Crowd', title: 'Heavy Crowd Gathered', time: new Date(NOW.getTime() - 1000 * 60 * 10), level: 'Medium', dist: '1.2km' }, // 10 min ago (LIVE)
      { id: 3, type: 'Accident', title: 'Road Blockage', time: new Date(NOW.getTime() - 1000 * 60 * 60 * 5), level: 'Medium', dist: '5km' }, // 5 hours ago (PAST)
      { id: 4, type: 'Theft', title: 'Chain Snatching', time: new Date(NOW.getTime() - 1000 * 60 * 60 * 24 * 2), level: 'High', dist: 'N/A' }, // 2 days ago (PAST)
      { id: 5, type: 'Safe', title: 'Police Patrolling', time: new Date(NOW.getTime() - 1000 * 60 * 2), level: 'Safe', dist: 'Nearby' }, // 2 min ago (LIVE)
    ];

    // --- STEP 2: Filter PRESENT Data (Live Alerts) ---
    // Rule: Incidents reported in the last 1 HOUR are LIVE.
    const live = allIncidents.filter(item => item.time > ONE_HOUR_AGO);
    
    // Formatter for UI
    const formattedLive = live.map(item => ({
      id: item.id,
      title: item.title,
      type: item.type,
      time: 'Just now', // Ideally calculate diff (e.g., "5 min ago")
      dist: item.dist,
      level: item.level
    }));
    setLiveAlerts(formattedLive);

    // --- STEP 3: Analyze PAST Data (History) ---
    // Rule: Analyze data from 1 Hour ago to 1 Month ago for Safety Score.
    const past = allIncidents.filter(item => item.time < ONE_HOUR_AGO && item.time > ONE_MONTH_AGO);
    
    let score = 100; // Start with perfect score
    past.forEach(incident => {
        if(incident.level === 'High') score -= 20;   // Theft reduces score significantly
        if(incident.level === 'Medium') score -= 10; // Crowd/Accident reduces moderately
        if(incident.level === 'Low') score -= 5;
    });

    // Ensure score doesn't drop below 0
    score = Math.max(0, score);

    setPastStats({
        safetyScore: score,
        riskLevel: score > 80 ? 'Safe Zone' : score > 50 ? 'Moderate Risk' : 'High Risk'
    });
  };

  useEffect(() => {
    fetchSafetyData();
    // In real app: Subscribe to Firebase updates here
    const interval = setInterval(fetchSafetyData, 30000); // Polling every 30s
    return () => clearInterval(interval);
  }, []);

  return { liveAlerts, pastStats };
};

export default useSafetyData;
