import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.astralspire.rpg',
  appName: 'Astral Spire',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#0A0714',
    allowMixedContent: false,
    captureInput: true,
  },
};

export default config;
