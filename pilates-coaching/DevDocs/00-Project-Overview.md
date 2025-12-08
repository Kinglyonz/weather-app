# PilatesCoach - Professional Frontend Implementation

## Project Overview

PilatesCoach is a production-ready pilates coaching and booking platform built with Next.js 15, React 19, and TypeScript. Following the professional methodology for "Vibe Coding with Synthetic Employees," this frontend application is structured for scalability, maintainability, and team collaboration.

## Architecture

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS
- **State Management**: React Context API (Auth)
- **Package Manager**: npm

### Directory Structure

```
pilates-coaching/
├── app/                          # Next.js App Router pages
│   ├── classes/                 # Classes listing page
│   ├── coaches/                 # Coaches directory page
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   └── favicon.ico
│
├── src/
│   ├── components/              # React components
│   │   ├── common/              # Reusable components
│   │   │   ├── Button.tsx       # Button component
│   │   │   └── ClassCard.tsx    # Class card component
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx       # Header navigation
│   │   │   ├── Footer.tsx       # Footer
│   │   │   └── RootLayout.tsx   # Main layout wrapper
│   │   └── sections/            # Page sections
│   │       ├── HeroSection.tsx
│   │       ├── FeaturesSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       └── CTASection.tsx
│   │
│   ├── context/                 # React Context
│   │   └── AuthContext.tsx      # Authentication context
│   │
│   ├── hooks/                   # Custom React hooks
│   │   └── useAsync.ts          # Async data fetching hook
│   │
│   ├── services/                # API service layer
│   │   └── pilatesService.ts    # Pilates API service
│   │
│   ├── lib/                     # Utility libraries
│   │   └── http.ts              # HTTP client
│   │
│   ├── utils/                   # Helper functions
│   │   ├── validation.ts        # Form validation
│   │   └── date.ts              # Date formatting
│   │
│   ├── types/                   # TypeScript types
│   │   └── index.ts             # All type definitions
│   │
│   └── constants/               # Application constants
│       └── index.ts             # Routes, messages, features
│
├── public/                       # Static assets
├── DevDocs/                     # Implementation guides
├── DevPlanDocs/                 # Architecture docs
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Key Features

### 1. **Authentication System**
- Context-based auth state management
- User role system (client, coach, admin)
- localStorage persistence
- Integrated with header navigation

### 2. **Pilates Classes System**
- Class listing with filtering and search
- Class cards with availability tracking
- Schedule management
- Difficulty level indicators
- Booking functionality

### 3. **Coaches Directory**
- Coach profiles with specialties
- Certification display
- Rating and review counts
- Experience metrics
- Contact information

### 4. **Responsive Design**
- Mobile-first approach
- Tailwind CSS utility classes
- Flexible grid layouts
- Touch-friendly interfaces

### 5. **Professional UI Components**
- Reusable Button component (variants: primary, secondary, outline)
- Class card with availability visualization
- Header with navigation
- Footer with links
- Hero section
- Features showcase
- Testimonials section
- Call-to-action section

## Development Guidelines

### Type Safety
- All components and functions use TypeScript
- Comprehensive type definitions in `src/types/index.ts`
- Strict mode enabled in tsconfig.json

### Component Structure
- Client components marked with `'use client'`
- Props interface for each component
- Prop destructuring in function signatures

### Service Layer
- All API calls through `pilatesService`
- Mock data for development
- Easy to replace with actual API calls

### State Management
- React Context for global auth state
- Custom hooks for async operations
- Props drilling for component-specific state

### Styling
- Tailwind CSS utility classes
- Consistent color scheme (pink/red for primary)
- Responsive breakpoints: sm, md, lg
- Custom components using `@apply` directive

## Running the Project

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## API Integration Points

The following services are ready for backend integration:

### Pilates Service
- `getClasses(filters?)` - Fetch pilates classes
- `getClassById(id)` - Get class details
- `getCoaches()` - Fetch all coaches
- `getCoachById(id)` - Get coach details
- `getCoachClasses(coachId)` - Get coach's classes
- `createBooking(userId, booking)` - Create class booking
- `getUserBookings(userId)` - Get user's bookings
- `cancelBooking(bookingId)` - Cancel a booking

### Auth Service
- `login(email, password)` - User login
- `register(email, password, name)` - User registration
- `logout()` - User logout
- `updateProfile(data)` - Update user profile

## Next Steps for Complete Implementation

1. **Authentication Pages**
   - `/login` - Login form
   - `/register` - Registration form
   - `/profile` - User profile management

2. **Booking System**
   - Shopping cart for multiple classes
   - Payment integration (Stripe)
   - Booking confirmation and history

3. **Backend Integration**
   - Replace mock data with real API calls
   - Database setup (MongoDB/PostgreSQL)
   - User authentication with JWT/Sessions

4. **Analytics**
   - Google Analytics integration
   - User behavior tracking
   - Class popularity metrics

5. **Email Notifications**
   - Booking confirmations
   - Class reminders
   - Newsletter integration

## Code Examples

### Using Auth Context
```typescript
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  return (
    <div>
      {isAuthenticated && <p>Welcome, {user?.name}!</p>}
    </div>
  );
}
```

### Fetching Classes
```typescript
import { pilatesService } from '@/services/pilatesService';

const classes = await pilatesService.getClasses({ 
  level: 'Beginner' 
});
```

### Creating Custom Hook
```typescript
import { useAsync } from '@/hooks/useAsync';

const { data, loading, error } = useAsync(
  () => pilatesService.getClasses(),
  true
);
```

## Performance Optimization

- Next.js Image optimization
- Code splitting with dynamic imports
- Lazy loading of components
- Optimized CSS with Tailwind purging
- Production builds with minification

## Security Considerations

- TypeScript for type safety
- Input validation utilities
- Secure localStorage for auth tokens
- CORS configuration ready
- XSS protection through React escaping

## Testing Strategy

Components are designed to be easily testable:
- Isolated service layer
- Mock data for testing
- Props-based component design
- Type-safe test files

## Deployment

Ready for deployment to:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Self-hosted servers

## Support and Maintenance

- Code is well-documented with TypeScript
- Clear folder structure
- Consistent naming conventions
- Easy to onboard new developers
