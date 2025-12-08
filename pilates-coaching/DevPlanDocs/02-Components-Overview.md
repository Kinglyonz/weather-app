# Components Overview

## Directory Structure and Component Inventory

### Common Components (`src/components/common/`)

#### Button.tsx
**Purpose**: Reusable button component with multiple variants
**Props**:
- `variant`: 'primary' | 'secondary' | 'outline'
- `size`: 'sm' | 'md' | 'lg'
- `isLoading`: boolean
- `disabled`: boolean

**Usage**:
```tsx
<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

#### ClassCard.tsx
**Purpose**: Display pilates class information with booking capability
**Props**:
- `pilatesClass`: PilatesClass
- `onBook`: (classId: string) => void
- `isBooked`: boolean

**Features**:
- Class level indicator with color coding
- Schedule display with formatted times
- Availability visualization with progress bar
- Book and Details buttons

### Layout Components (`src/components/layout/`)

#### Header.tsx
**Purpose**: Navigation header with branding and auth buttons
**Features**:
- Logo and branding
- Navigation links (Classes, Coaches, About, Contact)
- Conditional auth buttons (Login/Signup or Dashboard/Logout)
- Sticky positioning
- Mobile responsive

#### Footer.tsx
**Purpose**: Footer with links and contact information
**Sections**:
- Brand information
- Quick links
- Support links
- Contact details
- Social media links

#### RootLayout.tsx
**Purpose**: Main layout wrapper
**Structure**:
- Header
- Main content area
- Footer

### Section Components (`src/components/sections/`)

#### HeroSection.tsx
**Purpose**: Landing page hero section
**Content**:
- Large headline
- Subheading
- Call-to-action buttons
- Gradient background

#### FeaturesSection.tsx
**Purpose**: Feature highlights section
**Content**:
- 4 feature cards with icons
- Title and description
- Based on FEATURES constant

#### TestimonialsSection.tsx
**Purpose**: Client testimonials section
**Content**:
- 3 testimonial cards
- Client name, role, and avatar
- Star ratings
- Quote text

#### CTASection.tsx
**Purpose**: Call-to-action section
**Content**:
- Headline
- Description
- Sign-up button
- Pink background

## Component Usage Patterns

### Creating a New Component

```typescript
'use client'; // if using client features

import React from 'react';
import { SomeType } from '@/types';

interface ComponentProps {
  prop1: string;
  prop2?: number;
  onAction?: () => void;
}

export const MyComponent: React.FC<ComponentProps> = ({
  prop1,
  prop2 = 0,
  onAction,
}) => {
  return (
    <div>
      {prop1}
    </div>
  );
};
```

### Using Components

```typescript
import { Button } from '@/components/common/Button';
import { HeroSection } from '@/components/sections/HeroSection';

export default function Page() {
  return (
    <>
      <HeroSection />
      <Button>Click</Button>
    </>
  );
}
```

## Component Communication

### Props Drilling
Components pass data down through props:
```
Page → Layout → Section → Component → SubComponent
```

### Context Usage
Global state accessed via hooks:
```typescript
import { useAuth } from '@/context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated } = useAuth();
  // ...
};
```

### Event Handlers
Components accept callbacks for user interactions:
```typescript
<Button onClick={() => handleBookClass(classId)}>
  Book Now
</Button>
```

## Component Styling

### Tailwind CSS
All components use Tailwind utility classes:
```tsx
<div className="flex gap-4 md:gap-6 lg:gap-8">
  <button className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition">
    Action
  </button>
</div>
```

### Responsive Design
Components are responsive across breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px

## Reusability Guidelines

### DRY (Don't Repeat Yourself)
- Extract repeated code into components
- Use variant props for different states
- Leverage composition patterns

### Single Responsibility
- Each component does one thing well
- Props interface is clear and limited
- Component name describes its purpose

### Flexibility
- Accept props for customization
- Support conditional rendering
- Enable event callbacks

## Testing Components

Components are designed for easy testing:

```typescript
// Test Button variant
render(<Button variant="primary">Click</Button>);

// Test ClassCard with mock data
const mockClass = { /* ... */ };
render(<ClassCard pilatesClass={mockClass} />);

// Test with user interaction
const handleBook = jest.fn();
render(<ClassCard onBook={handleBook} />);
// user clicks button
expect(handleBook).toHaveBeenCalled();
```

## Component Performance

### Optimization Techniques
1. **Memoization**: Use React.memo for static components
2. **Callback Memoization**: Use useCallback for handlers
3. **Lazy Loading**: Dynamic imports for heavy components
4. **Image Optimization**: Next.js Image component

### Code Splitting
- Route-based splitting (automatic)
- Component-based splitting (manual with dynamic imports)
- Utility library splitting (separate files)

## Accessibility

Components follow accessibility best practices:
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus indicators

## Future Component Additions

Planned components for future phases:
- `LoginForm` - User login form
- `RegisterForm` - User registration form
- `BookingCart` - Shopping cart for classes
- `UserProfile` - User profile management
- `CoachDetail` - Detailed coach profile page
- `ClassDetail` - Detailed class information page
- `Pagination` - Reusable pagination component
- `Modal` - Reusable modal dialog
- `Toast` - Toast notifications
- `Loading` - Loading spinner
