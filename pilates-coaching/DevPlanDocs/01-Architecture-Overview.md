# PilatesCoach Architecture Overview

## System Design

### Frontend Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js App Router                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Pages / Route Handlers                     │   │
│  │  (home, classes, coaches, booking, profile)         │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Components (UI Layer)                     │   │
│  │  - Common (Button, ClassCard, etc.)                │   │
│  │  - Layout (Header, Footer, RootLayout)             │   │
│  │  - Sections (Hero, Features, Testimonials)         │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Context & Hooks (State Layer)              │   │
│  │  - AuthContext (user state)                         │   │
│  │  - useAsync (data fetching)                         │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Services (Business Logic Layer)             │   │
│  │  - pilatesService (classes, coaches, bookings)      │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Utilities & Libraries                    │   │
│  │  - HTTP Client                                      │   │
│  │  - Validation                                       │   │
│  │  - Date formatting                                  │   │
│  └──────────────────────────────────────────────────────┘   │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              External APIs                          │   │
│  │  (Backend API - to be implemented)                 │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### User Authentication Flow
```
User Input (Login Form)
    ↓
AuthContext.login()
    ↓
Backend API Call (placeholder)
    ↓
Store User in Context & localStorage
    ↓
Update UI with User Data
    ↓
Navigate to Dashboard/Home
```

### Class Booking Flow
```
User Clicks "Book Class"
    ↓
Check Authentication
    ↓
pilatesService.createBooking()
    ↓
Update Available Spots
    ↓
Show Success Message
    ↓
Add to Booked Classes List
```

## Component Hierarchy

```
RootLayout
├── Header
│   ├── Logo
│   ├── Navigation Links
│   └── Auth Buttons (Login/Logout)
│
├── Main Content
│   ├── HomePage
│   │   ├── HeroSection
│   │   ├── FeaturesSection
│   │   ├── TestimonialsSection
│   │   └── CTASection
│   │
│   ├── ClassesPage
│   │   ├── Search & Filters
│   │   └── ClassCard Grid
│   │
│   └── CoachesPage
│       └── Coach Profile Grid
│
└── Footer
    ├── Links
    ├── Contact Info
    └── Social Media
```

## State Management Strategy

### Global State (Context)
- **AuthContext**: User authentication, profile, login/logout

### Local State (Component)
- **ClassesPage**: Search query, selected level, booked classes
- **PilatesService**: Mock data storage

### Derived State
- Available spots, capacity percentage, upcoming classes

## API Integration Points

### Ready for Backend Connection
1. **Authentication API**
   - POST /api/auth/login
   - POST /api/auth/register
   - POST /api/auth/logout

2. **Classes API**
   - GET /api/classes
   - GET /api/classes/{id}
   - POST /api/classes/book

3. **Coaches API**
   - GET /api/coaches
   - GET /api/coaches/{id}

4. **Bookings API**
   - GET /api/bookings
   - POST /api/bookings
   - DELETE /api/bookings/{id}

## Styling Architecture

### Tailwind CSS Setup
- Configuration in `tailwind.config.ts`
- Global styles in `app/globals.css`
- Utility-first approach
- Responsive design with breakpoints

### Color Scheme
- **Primary**: Pink (#ec4899)
- **Secondary**: Gray (#6b7280)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)

## Performance Considerations

1. **Code Splitting**: Next.js automatic route-based splitting
2. **Image Optimization**: Next.js Image component
3. **CSS Optimization**: Tailwind CSS purging
4. **Component Memoization**: React.memo for static components
5. **Data Fetching**: Service layer abstraction

## Security Implementation

1. **Type Safety**: TypeScript strict mode
2. **Input Validation**: Utility functions for email, password, etc.
3. **Authentication**: Context-based with localStorage
4. **XSS Prevention**: React's built-in escaping
5. **CORS**: Ready for backend configuration

## Deployment Architecture

```
├── Development
│   ├── Local: npm run dev
│   └── Hot reload enabled
│
├── Staging
│   ├── npm run build
│   └── npm start
│
└── Production
    ├── Vercel/Netlify/AWS
    └── Environment variables for API URLs
```

## Technology Decisions

### Why Next.js?
- Server-side rendering capabilities
- API routes for backend integration
- Built-in optimization
- Great developer experience

### Why TypeScript?
- Type safety and better IDE support
- Catch errors at compile time
- Self-documenting code
- Easier refactoring

### Why Tailwind CSS?
- Utility-first approach
- Consistent design system
- Rapid prototyping
- Small bundle size

### Why React Context?
- Lightweight for global state
- No external dependencies
- Perfect for authentication
- Easy to understand and maintain
