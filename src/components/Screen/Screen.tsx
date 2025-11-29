import React from 'react';

import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';

import type { Href } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  ScrollViewContainer,
  ViewContainer,
} from './components/ScreenContainer';
import { ScreenHeader } from './components/ScreenHeader';

export type ScreenProps = {
  children: React.ReactNode;
  canGoBack?: boolean;
  screenGoBack?: Href;
  scrollable?: boolean;
  style?: React.ComponentProps<typeof ViewContainer>['style'];
  title?: string;
  paddingHorizontally?: boolean;
  bounces?: boolean;
  backGroundColor?: string;
  withSafeAreaTop?: boolean;
  withSafeAreBottom?: boolean;
  isScrollToTop?: boolean;
  isScrollToBottom?: boolean;
  keyboardVerticalOffSetIOS?: number;
};

const DEFAULT_BACKGROUND = '#0d0d0d';

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
});

export const ScreenCustom = ({
  children,
  canGoBack = false,
  screenGoBack = undefined,
  scrollable = false,
  style,
  title,
  paddingHorizontally = false,
  backGroundColor,
  withSafeAreaTop = true, // SAFE AREA TO TOP
  withSafeAreBottom = true,
  bounces = true,
  keyboardVerticalOffSetIOS = -30,
  isScrollToTop = false,
  isScrollToBottom = false,
}: ScreenProps) => {
  const Container = scrollable ? ScrollViewContainer : ViewContainer;
  const backgroundColorValue = backGroundColor ?? DEFAULT_BACKGROUND;
  const backgroundStyle = React.useMemo(
    () => ({ backgroundColor: backgroundColorValue }),
    [backgroundColorValue]
  );
  const edges = React.useMemo(
    () =>
      [
        withSafeAreaTop ? 'top' : undefined,
        withSafeAreBottom ? 'bottom' : undefined,
      ].filter(Boolean) as ('top' | 'bottom')[],
    [withSafeAreaTop, withSafeAreBottom]
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={
        Platform.OS === 'ios' ? keyboardVerticalOffSetIOS : undefined
      }
      style={[styles.keyboardAvoidingView, backgroundStyle]}
    >
      <SafeAreaView edges={edges} style={styles.safeArea}>
        <Container
          backgroundColor={backgroundColorValue}
          bounces={bounces}
          isScrollToTop={isScrollToTop}
          isScrollToBottom={isScrollToBottom}
          style={style}
        >
          <ScreenHeader
            title={title}
            canGoBack={canGoBack}
            screenGoBack={screenGoBack}
            paddingHorizontal={paddingHorizontally ? '$6' : undefined}
          />
          {children}
        </Container>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};
