import { StyleSheet } from 'react-native';

import Animated, {
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { Box } from '@components';

const ICON_SIZE = 42;

const styles = StyleSheet.create({
  orbitingIcon: {
    position: 'absolute',
  },
});

type IconComponent = React.ComponentType<{
  width: number;
  height: number;
}>;

export interface OrbitingIconProps {
  index: number;
  rotation: SharedValue<number>;
  IconComponent: IconComponent;
  orbitRadius: number;
  totalIcons: number;
  iconSize?: number;
}

export const OrbitingIcon = ({
  index,
  rotation,
  IconComponent,
  orbitRadius,
  totalIcons,
  iconSize = ICON_SIZE,
}: OrbitingIconProps) => {
  const angle = (index * 360) / totalIcons;

  const animatedStyle = useAnimatedStyle(() => {
    // Calculate position based on rotation using trigonometry
    // Use modulo to handle values beyond 360 smoothly
    const currentRotation = rotation.value % 360;
    const currentAngle = (angle + currentRotation) * (Math.PI / 180);
    const x = Math.cos(currentAngle) * orbitRadius;
    const y = Math.sin(currentAngle) * orbitRadius;

    return {
      transform: [{ translateX: x }, { translateY: y }],
    };
  });

  return (
    <Animated.View style={[styles.orbitingIcon, animatedStyle]}>
      <Box
        className='items-center justify-center rounded-3xl'
        style={{
          width: iconSize,
          height: iconSize,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.3,
          shadowRadius: 10,
          elevation: 10,
        }}
      >
        <IconComponent width={iconSize} height={iconSize} />
      </Box>
    </Animated.View>
  );
};
