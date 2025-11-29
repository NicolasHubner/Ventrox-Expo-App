import React, { useCallback, useMemo, useRef } from 'react';

import {
  ScrollView,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { useFocusEffect } from '@react-navigation/native';

interface Props {
  children: React.ReactNode;
  backgroundColor?: string;
  isScrollToTop?: boolean;
  isScrollToBottom?: boolean;
  bounces?: boolean;
  style?: StyleProp<ViewStyle>;
}

const DEFAULT_BACKGROUND = '#0d0d0d';

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  view: {
    flex: 1,
  },
});

export const ScrollViewContainer = ({
  children,
  backgroundColor = DEFAULT_BACKGROUND,
  isScrollToTop,
  isScrollToBottom,
  bounces = true,
  style,
}: Props) => {
  const scrollViewRef = useRef<ScrollView>(null);

  useFocusEffect(
    useCallback(() => {
      // Scroll to the top when the screen is focused
      if (scrollViewRef.current && isScrollToTop) {
        scrollViewRef.current.scrollTo({
          y: 0,
          animated: true,
        });
      }
      if (scrollViewRef.current && isScrollToBottom) {
        scrollViewRef.current.scrollToEnd({
          animated: true,
        });
      }

      return () => {};
    }, [isScrollToTop, isScrollToBottom])
  );

  const scrollViewStyle = useMemo(() => {
    const backgroundStyle = { backgroundColor };
    return [styles.scrollView, backgroundStyle, style];
  }, [backgroundColor, style]);

  return (
    <ScrollView
      ref={scrollViewRef}
      bounces={bounces}
      stickyHeaderHiddenOnScroll
      keyboardShouldPersistTaps='handled'
      style={scrollViewStyle}
      showsVerticalScrollIndicator={false}
      className='w-full'
    >
      {children}
    </ScrollView>
  );
};

export const ViewContainer = ({
  children,
  backgroundColor = DEFAULT_BACKGROUND,
  style,
}: Props) => {
  const viewStyle = useMemo(() => {
    const backgroundStyle = { backgroundColor };
    return [styles.view, backgroundStyle, style];
  }, [backgroundColor, style]);

  return (
    <View style={viewStyle} className='w-full'>
      {children}
    </View>
  );
};
