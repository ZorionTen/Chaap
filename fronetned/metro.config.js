const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Enhanced error reporting
config.resolver.assetExts.push(...['bin', 'txt', 'jpg', 'png', 'svg']);

// Better source maps for debugging
config.transformer.minifierConfig = {
  keep_fnames: true,
  mangle: {
    keep_fnames: true,
  },
};

module.exports = config;
