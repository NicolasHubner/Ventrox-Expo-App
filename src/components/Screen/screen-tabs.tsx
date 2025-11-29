import { Dimensions } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const ScreenTabs = ({
  children,
  paddingTop,
  paddingHorizontal = false,
}: {
  children: React.ReactNode;
  paddingTop?: number;
  paddingHorizontal?: boolean;
}) => {
  const { top } = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={['#6401FE', '#000000', '#000000', '#000000']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{
        flex: 1,
        paddingTop: !paddingTop ? top + 12 : paddingTop,
        paddingHorizontal: paddingHorizontal ? 24 : 0,
        minHeight: Dimensions.get('window').height - 50,
      }}
    >
      {children}
    </LinearGradient>
  );
};
