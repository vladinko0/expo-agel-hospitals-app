const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push('cjs');

// Pridáme alias pre chýbajúci modul
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'react/compiler-runtime': path.resolve(__dirname, 'shims/react-compiler-runtime.js'),
};

module.exports = config;