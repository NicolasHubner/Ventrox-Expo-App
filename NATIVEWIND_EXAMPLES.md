# NativeWind Usage Guide

NativeWind brings Tailwind CSS to React Native! Here's how to use it effectively in this project.

## Basic Usage

### 1. Using className with static styles
```tsx
import { View, Text } from 'react-native';

<View className="flex-1 bg-background-black p-4">
  <Text className="text-white text-2xl font-bold">Hello World</Text>
</View>
```

### 2. Using Gluestack UI components (Preferred)
```tsx
import { Box } from '@components/box';
import { Text } from '@components/text';

<Box className="flex-1 bg-background-black p-4">
  <Text size="xl" className="text-white font-bold">Hello World</Text>
</Box>
```

### 3. Conditional classes with template literals
```tsx
const [isActive, setIsActive] = useState(false);

<View className={`p-4 rounded-lg ${isActive ? 'bg-green-500' : 'bg-gray-500'}`}>
  <Text className={`${isActive ? 'text-white' : 'text-gray-300'}`}>
    Status
  </Text>
</View>
```

### 4. Dynamic classes based on props
```tsx
interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'sm' | 'lg';
}

const Button = ({ variant, size }: ButtonProps) => (
  <View className={`
    rounded-full items-center justify-center
    ${variant === 'primary' ? 'bg-background-green' : 'bg-gray-600'}
    ${size === 'sm' ? 'px-4 py-2' : 'px-6 py-4'}
  `}>
    <Text className={size === 'sm' ? 'text-sm' : 'text-lg'}>
      Click Me
    </Text>
  </View>
);
```

## Available Tailwind Classes

### Layout
- `flex`, `flex-1`, `flex-row`, `flex-col`
- `items-center`, `items-start`, `items-end`
- `justify-center`, `justify-between`, `justify-around`
- `absolute`, `relative`
- `gap-2`, `gap-4`, `gap-6`

### Spacing
- `p-4`, `px-6`, `py-2`, `pt-4`, `pb-2`, `pl-3`, `pr-3`
- `m-4`, `mx-6`, `my-2`, `mt-4`, `mb-2`, `ml-3`, `mr-3`
- Negative margins: `-mt-4`, `-ml-2`

### Sizing
- `w-full`, `w-1/2`, `w-screen`
- `h-full`, `h-screen`
- `w-12`, `h-12` (fixed sizes)
- `min-w-0`, `max-w-full`

### Colors (from tailwind.config.js)
- `bg-background-black`, `bg-background-green`
- `text-white`, `text-gray-300`
- `border-outline-active`, `border-outline-inactive`

### Borders
- `border`, `border-2`, `border-4`
- `border-t`, `border-b`, `border-l`, `border-r`
- `border-white`, `border-gray-500`
- `rounded`, `rounded-lg`, `rounded-full`
- `rounded-t-lg`, `rounded-b-lg`

### Effects
- `opacity-50`, `opacity-75`, `opacity-100`
- `shadow`, `shadow-md`, `shadow-lg`

### Typography
- `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`
- `font-normal`, `font-medium`, `font-semibold`, `font-bold`
- `text-center`, `text-left`, `text-right`
- `uppercase`, `lowercase`, `capitalize`

### Transforms
- `scale-100`, `scale-105`, `scale-110`
- `rotate-45`, `rotate-90`

## When to Use Style vs className

### Use className for:
✅ Static styles
✅ Conditional classes
✅ Layout and spacing
✅ Colors from your theme
✅ Typography

### Use style for:
✅ Dynamic values (calculations)
✅ Shadows (limited NativeWind support on React Native)
✅ Complex transforms
✅ Platform-specific styles

### Example combining both:
```tsx
<View
  className="flex-1 items-center justify-center rounded-full border-4 border-background-black"
  style={{
    width: 56,
    height: 56,
    backgroundColor: colors.background.green,
    shadowColor: colors.background.green,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 12,
  }}
>
  <Icon name="plus" size={24} />
</View>
```

## Custom Colors in Tailwind Config

Your `tailwind.config.js` has custom colors:

```js
colors: {
  background: {
    black: '#0A0A0A',
    green: '#39FF14',
  },
  outline: {
    active: '#39FF14',
    inactive: '#4A4A4A',
  },
}
```

Use them like:
- `bg-background-black`
- `bg-background-green`
- `text-outline-active`
- `border-outline-inactive`

## Tips

1. **Use Gluestack components** from `@components` for consistent styling
2. **Combine classes** using template literals for dynamic styles
3. **Keep shadows in style prop** - better cross-platform support
4. **Use semantic color names** from your tailwind config
5. **Leverage focused states** with conditional classes in tab icons

## Common Patterns

### Card Component
```tsx
<Box className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
  <Text className="text-white text-xl font-bold mb-2">Title</Text>
  <Text className="text-gray-400 text-sm">Description</Text>
</Box>
```

### Button Component
```tsx
<Box className="bg-background-green rounded-full px-8 py-4">
  <Text className="text-black text-center font-semibold text-lg">
    Press Me
  </Text>
</Box>
```

### List Item
```tsx
<Box className="flex-row items-center justify-between py-4 border-b border-gray-800">
  <Text className="text-white text-base">Item Name</Text>
  <Icon name="chevron-right" size={20} color="#666" />
</Box>
```
