# Vetrox Expo App

A modern React Native betting application built with Expo, featuring file-based routing, state management, and a comprehensive UI system.

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
  - [UI Components](#ui-components)
  - [State Management](#state-management)
  - [Navigation](#navigation)
  - [Screens](#screens)
- [Development Guidelines](#-development-guidelines)
- [Testing](#-testing)
- [Building](#-building)

---

## 🚀 Tech Stack

**Core:**
- [React Native](https://reactnative.dev/) `0.79.5` - Cross-platform mobile framework
- [Expo](https://expo.dev/) `~53.0.20` - Development platform
- [TypeScript](https://www.typescriptlang.org/) `~5.8.3` - Type safety

**Navigation:**
- [Expo Router](https://docs.expo.dev/router/introduction/) `~5.1.4` - File-based routing

**UI System:**
- [Gluestack UI](https://gluestack.io/) `^1.1.73` - Component library
- [NativeWind](https://www.nativewind.dev/) `^4.1.23` - Tailwind CSS for React Native
- [Lucide React Native](https://lucide.dev/) `0.510.0` - Icons

**State Management:**
- [Zustand](https://zustand-demo.pmnd.rs/) `^5.0.8` - State management
- [React Native MMKV](https://github.com/mrousavy/react-native-mmkv) `^3.3.1` - Fast persistent storage

**Data Fetching:**
- [TanStack Query](https://tanstack.com/query/latest) `^5.89.0` - Async state management

**Forms & Validation:**
- [React Hook Form](https://react-hook-form.com/) `^7.62.0` - Form handling
- [Zod](https://zod.dev/) `^4.1.8` - Schema validation

**Animation:**
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) `~3.17.4` - Animations
- [Legend Motion](https://legendapp.com/open-source/motion/) `2.4.0` - Animation library

**Testing:**
- [Jest](https://jestjs.io/) `~29.7.0` - Testing framework
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/) `^13.3.3` - Component testing

---

## 📦 Prerequisites

- **Node.js** `v18+` or `v20+`
- **npm** or **Yarn**
- **Expo CLI** (installed automatically with project)

**Platform-specific:**
- **iOS**: macOS with Xcode 14+
- **Android**: Android Studio with SDK 33+
- **Mobile**: [Expo Go](https://expo.dev/client) app (for quick testing)

---

## 🏁 Getting Started

### 1. Install Dependencies

```bash
# Using npm
npm install

# Using Yarn
yarn install
```

### 2. Start Development Server

```bash
# Start with dev client
npm start

# Or specific platform
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web browser
```

### 3. Open on Device

- **iOS**: Press `i` in terminal or scan QR with Camera app
- **Android**: Press `a` in terminal or scan QR with Expo Go
- **Web**: Press `w` in terminal

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server with dev client |
| `npm run ios` | Run on iOS simulator (macOS only) |
| `npm run android` | Run on Android emulator |
| `npm run web` | Run in web browser |
| `npm test` | Run Jest tests in watch mode |
| `npm run lint` | Check code with ESLint |
| `npm run lint:fix` | Fix ESLint errors automatically |
| `npm run prettier` | Check code formatting |
| `npm run prettier:fix` | Fix code formatting |
| `npm run format` | Run prettier + lint fix |
| `npm run check` | Run prettier + lint check |

---

## 📁 Project Structure

```
wage-expo/
├── app/                          # Expo Router navigation
│   ├── (container)/              # Root layout group
│   │   └── (app)/                # App layout group
│   │       ├── (private)/        # Protected routes
│   │       └── (public)/         # Public routes
│   ├── _layout.tsx               # Root layout
│   └── index.tsx                 # Entry point
├── src/
│   ├── components/               # Shared components
│   │   ├── Authentication/       # Auth-related components
│   │   ├── Common/               # Reusable UI components
│   │   ├── Content/              # Content components
│   │   ├── Feedback/             # Feedback components
│   │   ├── Form/                 # Form components
│   │   ├── Layout/               # Layout components
│   │   ├── Navigation/           # Navigation components
│   │   ├── Onboarding/           # Onboarding components
│   │   └── Typography/           # Text components
│   ├── screens/                  # Screen components
│   │   ├── create-account/
│   │   ├── friends/
│   │   ├── matches/
│   │   ├── profile/
│   │   └── ...
│   ├── store/                    # Zustand stores + MMKV
│   │   ├── middleware/           # Store middleware
│   │   ├── authStore.ts          # Auth state
│   │   ├── settingsStore.ts      # Settings state
│   │   ├── storage.ts            # MMKV utilities
│   │   └── index.ts              # Store exports
│   ├── domain/                   # Business logic
│   │   ├── auth/                 # Auth domain
│   │   └── wage/                 # Wage domain
│   └── constants/                # App constants
├── components/ui/                # Gluestack UI components
├── assets/                       # Images, fonts, etc.
├── docs/                         # Documentation
│   ├── CLAUDE.md                 # AI assistant guidelines
│   └── STORE.md                  # State management docs
├── android/                      # Android native code
├── ios/                          # iOS native code
├── app.json                      # Expo config
├── tsconfig.json                 # TypeScript config
└── package.json                  # Dependencies
```

---

## 🏗️ Architecture

### UI Components

This project uses **Gluestack UI** with **NativeWind** (Tailwind CSS) for styling.

**Import Pattern:**

```tsx
// ❌ Don't use React Native components directly
import { View, Text } from 'react-native';

// ✅ Use Gluestack components
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { HStack, VStack } from '@components';
```

**Styling Pattern:**

```tsx
// ❌ Old StyleSheet approach
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
});

// ✅ NativeWind + Gluestack
<Box className="flex-1 p-5">
  <Text size="xl" className="text-white font-bold">
    Hello World
  </Text>
</Box>
```

**Available Components:**

- Layout: `Box`, `HStack`, `VStack`, `SafeAreaView`, `ScrollView`
- Typography: `Text`, `Heading`
- Forms: `Input`, `FormControl`, `Select`, `Radio`, `Slider`
- Feedback: `Toast`, `Alert`, `AlertDialog`, `Spinner`, `Skeleton`, `Progress`
- Navigation: `Drawer`, `Menu`, `Tabs`, `BottomSheet`
- Media: `Image`, `Avatar`, `Icon`, `Badge`
- Overlays: `Modal`, `Popover`, `Tooltip`, `Portal`
- Data: `Card`, `Table`, `FlatList`, `SectionList`, `Grid`
- Actions: `FAB`, `Link`

**Path Aliases:**

- `@components` → `components/ui`
- `@screens` → `src/screens`
- `@store` → `src/store`
- `@` → `src/`

See [CLAUDE.md](./docs/CLAUDE.md) for detailed UI guidelines.

---

### State Management

This project uses **Zustand** with **MMKV** for fast, persistent state management.

**Benefits:**
- ✅ 30x faster than AsyncStorage
- ✅ Automatic persistence
- ✅ Type-safe with TypeScript
- ✅ Encrypted storage support
- ✅ Simple hook-based API

**Usage Example:**

```tsx
import { useAuthStore, useUser } from '@/store';

function ProfileScreen() {
  // Select specific state (optimized re-renders)
  const user = useUser();
  const { logout } = useAuthStore();

  return (
    <Box>
      <Text>Welcome, {user?.displayName}</Text>
      <Button onPress={logout}>Logout</Button>
    </Box>
  );
}
```

**Available Stores:**

- `useAuthStore` - Authentication (user, tokens, login/logout)
- `useSettingsStore` - App settings (theme, language, notifications)

**Direct Storage Access:**

```tsx
import { storageUtils, STORAGE_KEYS } from '@/store';

// Store data
storageUtils.setString(STORAGE_KEYS.AUTH_TOKEN, 'abc123');
storageUtils.setObject('user-prefs', { theme: 'dark' });

// Retrieve data
const token = storageUtils.getString(STORAGE_KEYS.AUTH_TOKEN);
const prefs = storageUtils.getObject('user-prefs');
```

See [docs/STORE.md](./docs/STORE.md) for complete documentation.

---

### Navigation

File-based routing with **Expo Router** (React Navigation under the hood).

**Route Groups:**

- `(public)` - Unauthenticated routes (login, signup)
- `(private)` - Authenticated routes (home, profile)
- `(tabs)` - Bottom tab navigation
- `(container)` - Layout wrappers

**Navigation Example:**

```tsx
import { router } from 'expo-router';

// Navigate
router.push('/profile');
router.replace('/login');
router.back();

// With params
router.push({ pathname: '/user/[id]', params: { id: '123' } });
```

**File Naming:**

- `index.tsx` - Root route of directory
- `[id].tsx` - Dynamic route
- `_layout.tsx` - Layout wrapper
- `(group)/` - Route group (doesn't affect URL)

---

### Screens

Screens are separated from routing logic for better organization and testability.

**Structure:**

```
src/screens/profile/
├── index.tsx              # Screen component
├── __tests__/             # Screen tests
│   └── ProfileScreen.test.tsx
├── components/            # Screen-specific components
│   ├── ProfileHeader.tsx
│   └── __tests__/
├── hooks/                 # Screen-specific hooks
│   ├── useProfileData.ts
│   └── __tests__/
└── types.ts               # Screen types
```

**Creating a Screen:**

1. **Create screen component:**

```tsx
// src/screens/example/index.tsx
import { Box, Text } from '@components';

export default function ExampleScreen() {
  return (
    <Box className="flex-1 items-center justify-center">
      <Text size="2xl">Example Screen</Text>
    </Box>
  );
}
```

2. **Create route file:**

```tsx
// app/(container)/(app)/(private)/example.tsx
import ExampleScreen from '@screens/example';

export default function ExampleRoute() {
  return <ExampleScreen />;
}
```

3. **Add tests:**

```tsx
// src/screens/example/__tests__/ExampleScreen.test.tsx
import { render } from '@testing-library/react-native';
import ExampleScreen from '../index';

describe('ExampleScreen', () => {
  it('renders correctly', () => {
    const { getByText } = render(<ExampleScreen />);
    expect(getByText('Example Screen')).toBeTruthy();
  });
});
```

---

## 💻 Development Guidelines

### Code Style

This project uses **ESLint** and **Prettier** for code consistency.

```bash
# Check formatting and linting
npm run check

# Auto-fix issues
npm run format
```

### Component Guidelines

1. **Use functional components** with hooks
2. **Import UI components** from `@components`
3. **Use Tailwind classes** via `className` prop
4. **Prefer Gluestack variants** over custom styles
5. **Create selector hooks** for Zustand stores

**Example:**

```tsx
import { Box, Text, Input, Button } from '@components';
import { useAuthStore } from '@/store';

export default function LoginForm() {
  const login = useAuthStore(state => state.login);

  return (
    <Box className="p-4 gap-4">
      <Text size="xl" className="font-bold">Login</Text>
      <Input placeholder="Email" />
      <Input placeholder="Password" secureTextEntry />
      <Button onPress={() => login(user, tokens)}>
        <Text>Submit</Text>
      </Button>
    </Box>
  );
}
```

### State Management Guidelines

1. **Use selector hooks** for optimized re-renders
2. **Partialize stores** to persist only needed data
3. **Version your stores** for migrations
4. **Keep actions simple** - no async logic in stores

See [docs/STORE.md](./docs/STORE.md) for best practices.

---

## 🧪 Testing

This project uses **Jest** and **React Native Testing Library**.

**Run Tests:**

```bash
# Watch mode
npm test

# Single run
npm test -- --watchAll=false

# Coverage
npm test -- --coverage
```

**Testing Guidelines:**

```tsx
import { render } from '@testing-library/react-native';
import { MyComponent } from '../MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    // ✅ Use query methods, not container
    const { getByText, getByRole } = render(<MyComponent />);
    expect(getByText('Hello')).toBeTruthy();
  });

  it('handles press events', () => {
    const onPress = jest.fn();
    const { getByRole } = render(<MyComponent onPress={onPress} />);

    fireEvent.press(getByRole('button'));
    expect(onPress).toHaveBeenCalled();
  });
});
```

**❌ Don't do this:**

```tsx
// container doesn't exist in React Native Testing Library
const { container } = render(<MyComponent />);
expect(container).toBeTruthy(); // ❌ Wrong
```

---

## 🔨 Building

This project uses **EAS Build** for production builds.

**Build Commands:**

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for development
eas build --profile development --platform ios
eas build --profile development --platform android

# Build for production
eas build --profile production --platform all
```

**Build Profiles:**

See `eas.json` for build configuration.

---

## 📚 Additional Documentation

- [CLAUDE.md](./docs/CLAUDE.md) - AI assistant guidelines & UI system
- [STORE.md](./docs/STORE.md) - State management documentation

---

## 📝 License

Private project - All rights reserved.

---

## 🤝 Contributing

This is a private project. Contact the team for contribution guidelines.
