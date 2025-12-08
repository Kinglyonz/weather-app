// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
export const API_TIMEOUT = 30000; // 30 seconds

// Class Levels
export const CLASS_LEVELS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
} as const;

// User Roles
export const USER_ROLES = {
  CLIENT: 'client',
  COACH: 'coach',
  ADMIN: 'admin',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  CLASSES: '/classes',
  COACHES: '/coaches',
  BOOKING: '/booking',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  LOGIN: '/login',
  REGISTER: '/register',
  ABOUT: '/about',
  CONTACT: '/contact',
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  DEFAULT_PAGE: 1,
} as const;

// Messages
export const MESSAGES = {
  SUCCESS_LOGIN: 'Successfully logged in!',
  SUCCESS_REGISTER: 'Account created successfully!',
  SUCCESS_BOOKING: 'Class booked successfully!',
  ERROR_GENERIC: 'Something went wrong. Please try again.',
  ERROR_INVALID_CREDENTIALS: 'Invalid email or password.',
  ERROR_EMAIL_EXISTS: 'Email already registered.',
  ERROR_CLASS_FULL: 'This class is at full capacity.',
  ERROR_NETWORK: 'Network error. Please check your connection.',
} as const;

// UI Configuration
export const TOAST_DURATION = 5000; // milliseconds

// Features
export const FEATURES = [
  {
    title: 'Expert Instructors',
    description: 'Learn from certified pilates instructors with years of experience',
    icon: '💪',
  },
  {
    title: 'Flexible Scheduling',
    description: 'Classes available throughout the day to fit your schedule',
    icon: '📅',
  },
  {
    title: 'All Levels Welcome',
    description: 'From beginners to advanced, we have classes for everyone',
    icon: '🎯',
  },
  {
    title: 'Transform Your Body',
    description: 'See noticeable results in strength, flexibility, and posture',
    icon: '✨',
  },
];
