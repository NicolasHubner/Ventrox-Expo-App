# Wage Expo Project - Claude Documentation

## UI Components System

This project uses **Gluestack UI with NativeWind** as the base styling system. All UI components are located in `components/ui/` directory.

### Available UI Components

- `avatar` - Avatar components
- `box` - Container/View wrapper with styling variants
- `card` - Card components
- `drawer` - Drawer/modal components
- `form-control` - Form input controls
- `gluestack-ui-provider` - Main provider component
- `hstack` - Horizontal stack layout
- `icon` - Icon components
- `image` - Image components
- `input` - Text input components
- `select` - Select/dropdown components
- `skeleton` - Loading skeleton components
- `spinner` - Loading spinner components
- `text` - Text components with variants
- `toast` - Toast notification components
- `vstack` - Vertical stack layout

### Usage Pattern

Instead of using React Native's built-in components with StyleSheet, use the custom Gluestack components:

```tsx
// ❌ Old pattern (StyleSheet)
import { View, Text, StyleSheet } from 'react-native';

const MyComponent = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Hello</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, color: 'white' }
});

// ✅ New pattern (Gluestack + NativeWind)
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

const MyComponent = () => (
  <Box className="flex-1 p-5">
    <Text size="xl" className="text-white">Hello</Text>
  </Box>
);
```

### Component Import Paths

Components can be imported using the `@components` alias:

```tsx
// Individual imports
import { Box } from '@components/box';
import { Text } from '@components/text';
import { Input } from '@components/input';
import { HStack } from '@components/hstack';
import { VStack } from '@components/vstack';

// Bulk import from index
import { Box, Text, Input, HStack, VStack } from '@components';
```

**Alias Configuration:**
- `@components/*` → `components/ui/*`
- Configured in both `tsconfig.json` and `babel.config.js`

### Styling System

- **Base**: NativeWind (Tailwind CSS for React Native)
- **Components**: Gluestack UI components with variant props
- **Classes**: Use Tailwind classes via `className` prop
- **Variants**: Use component-specific props (e.g., `size`, `bold`, etc.)

### Migration Notes

When converting from StyleSheet to Gluestack:

1. Replace `View` with `Box`
2. Replace `Text` with `Text` from `@/components/ui/text`
3. Replace `StyleSheet.create()` with Tailwind classes
4. Use NativeWind classes for styling
5. Import components from `@/components/ui/[component-name]`

### Migration Status - COMPLETED ✅

**All Screens Converted:**
- ✅ `success/index.tsx` - Already converted
- ✅ `index/index.tsx` - Converted
- ✅ `create-account/index.tsx` - Converted
- ✅ `friends/index.tsx` - Converted
- ✅ `invite/index.tsx` - Converted
- ✅ `matches/index.tsx` - Converted
- ✅ `notifications/index.tsx` - Converted
- ✅ `onboarding/index.tsx` - Converted
- ✅ `profile/index.tsx` - Converted
- ✅ `tour-guide/index.tsx` - Converted
- ✅ `username/index.tsx` - Converted
- ✅ `verify/index.tsx` - Converted
- ✅ `wage/index.tsx` - Converted
- ✅ `watchlist/index.tsx` - Converted

**Total: 14/14 screens converted** 🎉