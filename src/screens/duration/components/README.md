# Duration Screen Components

This directory contains components specific to the duration selection screen.

## Components

### `DurationItem`
Displays a single duration option with animated scaling and opacity based on scroll position.

**Props:**
- `duration`: Duration object with id, value, and label
- `index`: Item index in the list
- `scrollX`: Shared value for scroll position
- `selectedDuration`: Currently selected duration ID
- `itemWidth`: Width of each item
- `itemSpacing`: Spacing between items

### `SelectedLabel`
Displays a gradient "Selected" label positioned absolutely below the duration text.

**Features:**
- Purple to blue gradient background
- Rounded corners (pill shape)
- Semi-transparent for visual appeal

## Usage

```tsx
import { DurationItem, SelectedLabel } from './components';

// DurationItem is used in the main screen
<DurationItem
  duration={duration}
  index={index}
  scrollX={scrollX}
  selectedDuration={selectedDuration}
  itemWidth={ITEM_WIDTH}
  itemSpacing={ITEM_SPACING}
/>

// SelectedLabel is used inside DurationItem
{isSelected && <SelectedLabel />}
```
