import { useEffect } from 'react';

import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import DebugNavigation from '@/components/DebugNavigation';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { queryClient } from '@/src/config/queryClient';
import { fonts } from '@/src/theme/fonts';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

const isDebug = process.env.EXPO_PUBLIC_ENV !== 'production';

const RootLayout = () => {
  const [fontsLoaded, fontError] = useFonts(fonts);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <GluestackUIProvider>
          <OverlayProvider>
            <StatusBar style='dark' />
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name='(container)' />
              <Stack.Screen name='+not-found' />
              <Stack.Screen name='modal' />
            </Stack>
            {isDebug && <DebugNavigation />}
          </OverlayProvider>
        </GluestackUIProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default RootLayout;
