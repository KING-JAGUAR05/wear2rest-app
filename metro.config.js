// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Add support for .cjs and .mjs files 
config.resolver.sourceExts.push('cjs', 'mjs');

// Ensure 3D model assets are handled
config.resolver.assetExts.push('glb', 'gltf', 'png', 'jpg');

module.exports = config;
