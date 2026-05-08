'use client';

import { useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { App } from '@capacitor/app';

/**
 * CapacitorProvider handles native platform integration.
 * - Sets up status bar styling
 * - Hides splash screen after app loads
 * - Handles Android back button
 * - Only runs on native platforms (Android/iOS)
 */
export function CapacitorProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const setupNative = async () => {
      try {
        // Configure status bar
        await StatusBar.setStyle({ style: Style.Light });
        await StatusBar.setBackgroundColor({ color: '#0D9488' });

        // Hide splash screen after app is loaded
        await SplashScreen.hide({ fadeOutDuration: 300 });
      } catch (error) {
        console.warn('Capacitor native setup error:', error);
      }
    };

    setupNative();

    // Handle Android back button
    const backButtonListener = App.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) {
        window.history.back();
      } else {
        // On the home page, minimize the app instead of closing
        App.exitApp();
      }
    });

    return () => {
      backButtonListener.then(listener => listener.remove());
    };
  }, []);

  return <>{children}</>;
}
