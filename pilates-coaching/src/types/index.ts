// User and Authentication Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'client' | 'coach' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

// Coach Types
export interface Coach {
  id: string;
  name: string;
  email: string;
  specialties: string[];
  bio: string;
  image: string;
  rating: number;
  reviewCount: number;
  experience: number; // in years
  certification: string[];
  createdAt: Date;
}

// Class Types
export interface PilatesClass {
  id: string;
  name: string;
  description: string;
  coachId: string;
  coach?: Coach;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number; // in minutes
  maxCapacity: number;
  currentBookings: number;
  price: number;
  schedule: ClassSchedule[];
  image?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ClassSchedule {
  id: string;
  classId: string;
  dayOfWeek: number; // 0-6
  startTime: string; // HH:mm format
  endTime: string;
  isActive: boolean;
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  classId: string;
  classScheduleId: string;
  classDate: Date;
  status: 'confirmed' | 'cancelled' | 'completed';
  bookedAt: Date;
  cancelledAt?: Date;
}

export interface BookingRequest {
  classId: string;
  classScheduleId: string;
  classDate: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  total: number;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  name: string;
}
