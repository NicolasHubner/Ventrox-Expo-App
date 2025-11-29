const currentEnvironment = process.env.EXPO_PUBLIC_ENV;

const bundleNames = {
  dev: 'io.playventrox.dev',
  test: 'io.playventrox.test',
  production: 'io.playventrox.ventrox',
};

const bundleName = bundleNames[currentEnvironment] || bundleNames.test;

export default ({ config }) => ({
  name:
    currentEnvironment === 'production' ? 'Ventrox' : `Ventrox ${currentEnvironment}`,
  slug: 'ventrox-expo',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  scheme: 'ventrox',
  userInterfaceStyle: 'dark',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#000000',
  },
  assetBundlePatterns: ['**/*'],
  platforms: ['ios', 'android'],
  ios: {
    supportsTablet: false,
    bundleIdentifier: bundleName,
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#000000',
    },
    package: bundleName,
  },
  plugins: ['expo-router', 'expo-font', 'react-native-edge-to-edge'],
  extra: {
    ...config.extra,
    router: {},
    eas: {
      projectId: 'bc6263e0-fcda-4cc4-b3a8-dd033f642e2a',
    },
  },
  owner: 'ventrox',
  experiments: {
    typedRoutes: true,
  },
});
