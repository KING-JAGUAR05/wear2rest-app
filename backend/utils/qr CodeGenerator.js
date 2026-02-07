// QR Code Generator for Check-In Locations
// Generates unique QR codes for each tourist location

const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// ============================================
// QR CODE GENERATOR
// ============================================

/**
 * Generate QR code for a location
 * @param {Object} location - Location data
 * @returns {Promise<Object>} QR code data
 */
async function generateLocationQRCode(location) {
  try {
    // Create unique QR data
    const qrData = {
      type: 'CHECKIN',
      locationId: location._id || location.id,
      locationName: location.name,
      timestamp: new Date().toISOString(),
      secretKey: generateSecretKey(location)
    };

    const qrString = JSON.stringify(qrData);

    // Generate QR code as Data URL
    const qrCodeDataURL = await QRCode.toDataURL(qrString, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      quality: 0.95,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      width: 400
    });

    // Generate QR code as file
    const filename = `qr_${location.id}_${Date.now()}.png`;
    const filepath = path.join(__dirname, '..', 'public', 'qrcodes', filename);
    
    // Ensure directory exists
    const dir = path.dirname(filepath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    await QRCode.toFile(filepath, qrString, {
      errorCorrectionLevel: 'H',
      type: 'png',
      quality: 0.95,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      width: 400
    });

    return {
      qrCodeDataURL,
      qrCodeFile: filename,
      qrCodePath: filepath,
      qrData: qrString
    };

  } catch (error) {
    console.error('QR Code generation error:', error);
    throw new Error('Failed to generate QR code');
  }
}

/**
 * Generate secret key for location verification
 * @param {Object} location - Location data
 * @returns {String} Secret key
 */
function generateSecretKey(location) {
  const crypto = require('crypto');
  const secret = `${location._id || location.id}:${location.name}:WEAR2REST_SECRET`;
  return crypto.createHash('sha256').update(secret).digest('hex').substring(0, 16);
}

/**
 * Verify QR code
 * @param {String} qrDataString - QR code data string
 * @param {Object} location - Location to verify against
 * @returns {Boolean} Is valid
 */
function verifyQRCode(qrDataString, location) {
  try {
    const qrData = JSON.parse(qrDataString);
    
    // Check type
    if (qrData.type !== 'CHECKIN') return false;
    
    // Check location ID
    if (qrData.locationId !== (location._id || location.id).toString()) return false;
    
    // Check secret key
    const expectedSecret = generateSecretKey(location);
    if (qrData.secretKey !== expectedSecret) return false;
    
    return true;
  } catch (error) {
    console.error('QR verification error:', error);
    return false;
  }
}

// ============================================
// BATCH QR CODE GENERATOR
// ============================================

/**
 * Generate QR codes for all locations
 * @param {Array} locations - Array of location objects
 * @returns {Promise<Array>} Generated QR codes
 */
async function generateBatchQRCodes(locations) {
  const results = [];
  
  for (const location of locations) {
    try {
      const qrCode = await generateLocationQRCode(location);
      results.push({
        locationId: location._id || location.id,
        locationName: location.name,
        ...qrCode
      });
      console.log(`✅ Generated QR code for: ${location.name}`);
    } catch (error) {
      console.error(`❌ Failed to generate QR code for ${location.name}:`, error.message);
      results.push({
        locationId: location._id || location.id,
        locationName: location.name,
        error: error.message
      });
    }
  }
  
  return results;
}

// ============================================
// SAMPLE LOCATIONS FOR TESTING
// ============================================

const SAMPLE_LOCATIONS = [
  {
    id: '1',
    name: 'Manali',
    type: 'HillStation',
    coordinates: [77.1892, 32.2432]
  },
  {
    id: '2',
    name: 'Rishikesh',
    type: 'Adventure',
    coordinates: [78.2676, 30.0869]
  },
  {
    id: '3',
    name: 'Goa Beach',
    type: 'Beach',
    coordinates: [74.1240, 15.2993]
  },
  {
    id: '4',
    name: 'Jaipur City Palace',
    type: 'Monument',
    coordinates: [75.8267, 26.9260]
  },
  {
    id: '5',
    name: 'Kerala Backwaters',
    type: 'Beach',
    coordinates: [76.3388, 9.9312]
  }
];

// ============================================
// CLI SCRIPT TO GENERATE QR CODES
// ============================================

if (require.main === module) {
  console.log('🎨 Generating QR Codes for Check-In Locations...\n');
  
  generateBatchQRCodes(SAMPLE_LOCATIONS)
    .then((results) => {
      console.log('\n✅ QR Code Generation Complete!');
      console.log(`Total: ${results.length}`);
      console.log(`Success: ${results.filter(r => !r.error).length}`);
      console.log(`Failed: ${results.filter(r => r.error).length}`);
      
      // Save results to JSON
      const outputFile = path.join(__dirname, '..', 'public', 'qrcodes', 'qr_codes.json');
      fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
      console.log(`\n📁 Results saved to: ${outputFile}`);
      
      // Print QR data URLs
      console.log('\n📊 QR Code Data URLs:');
      results.filter(r => !r.error).forEach((result, index) => {
        console.log(`\n${index + 1}. ${result.locationName}`);
        console.log(`   Data URL: ${result.qrCodeDataURL.substring(0, 50)}...`);
        console.log(`   File: ${result.qrCodeFile}`);
      });
      
    })
    .catch((error) => {
      console.error('❌ QR Code generation failed:', error);
      process.exit(1);
    });
}

// ============================================
// EXPORT FUNCTIONS
// ============================================

module.exports = {
  generateLocationQRCode,
  generateBatchQRCodes,
  verifyQRCode,
  generateSecretKey,
  SAMPLE_LOCATIONS
};
