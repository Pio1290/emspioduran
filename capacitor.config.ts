import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tesda.emsnc2.reviewer',
  appName: 'TESDA EMS NC II Reviewer',
  webDir: 'out',
  server: {
    // Use HTTPS scheme for better compatibility with APIs
    androidScheme: 'https',
    // Allow local navigation for SPA routing
    cleartext: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#0d9488',
      showSpinner: true,
      spinnerColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0d9488',
    },
    App: {
      // Handle Android back button in CapacitorProvider
    },
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#0d9488',
    // Build config
    buildOptions: {
      signingType: 'apksigner',
    },
  },
};

export default config;
