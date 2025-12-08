import { PilatesClass, Coach, Booking, BookingRequest, ApiResponse } from '@/types';

// Mock data for development
const mockClasses: PilatesClass[] = [
  {
    id: '1',
    name: 'Beginner Mat Pilates',
    description: 'Perfect for those new to pilates. Learn the fundamentals of proper breathing, alignment, and core engagement.',
    coachId: '1',
    level: 'Beginner',
    duration: 60,
    maxCapacity: 15,
    currentBookings: 12,
    price: 25,
    schedule: [
      { id: 's1', classId: '1', dayOfWeek: 1, startTime: '09:00', endTime: '10:00', isActive: true },
      { id: 's2', classId: '1', dayOfWeek: 3, startTime: '18:00', endTime: '19:00', isActive: true },
    ],
    tags: ['mat', 'beginner', 'flexibility'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Reformer Conditioning',
    description: 'Strengthen and tone your body using pilates reformer machines in this intermediate class.',
    coachId: '2',
    level: 'Intermediate',
    duration: 50,
    maxCapacity: 10,
    currentBookings: 8,
    price: 35,
    schedule: [
      { id: 's3', classId: '2', dayOfWeek: 2, startTime: '10:30', endTime: '11:20', isActive: true },
      { id: 's4', classId: '2', dayOfWeek: 5, startTime: '17:00', endTime: '17:50', isActive: true },
    ],
    tags: ['reformer', 'conditioning', 'intermediate'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Advanced Flow',
    description: 'Advanced pilates class focusing on dynamic movements and advanced techniques.',
    coachId: '3',
    level: 'Advanced',
    duration: 55,
    maxCapacity: 12,
    currentBookings: 11,
    price: 40,
    schedule: [
      { id: 's5', classId: '3', dayOfWeek: 4, startTime: '08:00', endTime: '08:55', isActive: true },
      { id: 's6', classId: '3', dayOfWeek: 6, startTime: '10:00', endTime: '10:55', isActive: true },
    ],
    tags: ['advanced', 'flow', 'challenging'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const mockCoaches: Coach[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    specialties: ['Mat Pilates', 'Flexibility'],
    bio: 'Certified Pilates instructor with 10+ years of experience. Specializes in helping beginners build a strong foundation.',
    image: '/coaches/sarah.jpg',
    rating: 4.8,
    reviewCount: 45,
    experience: 10,
    certification: ['Pilates Method Alliance', 'NASM'],
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Maria Gomez',
    email: 'maria@example.com',
    specialties: ['Reformer', 'Conditioning'],
    bio: 'Expert in reformer techniques. Helps clients build strength and endurance through challenging workouts.',
    image: '/coaches/maria.jpg',
    rating: 4.9,
    reviewCount: 62,
    experience: 12,
    certification: ['Pilates Method Alliance', 'ACE'],
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'David Chen',
    email: 'david@example.com',
    specialties: ['Advanced Flow', 'Injury Prevention'],
    bio: 'Advanced pilates trainer focused on helping experienced practitioners reach new levels of fitness.',
    image: '/coaches/david.jpg',
    rating: 4.7,
    reviewCount: 38,
    experience: 15,
    certification: ['Pilates Method Alliance', 'Sports Performance'],
    createdAt: new Date(),
  },
];

class PilatesService {
  // Classes
  async getClasses(filters?: { level?: string; search?: string }): Promise<PilatesClass[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    let filtered = [...mockClasses];

    if (filters?.level) {
      filtered = filtered.filter(c => c.level === filters.level);
    }

    if (filters?.search) {
      const search = filters.search.toLowerCase();
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(search) ||
        c.description.toLowerCase().includes(search) ||
        c.tags.some(tag => tag.toLowerCase().includes(search))
      );
    }

    return filtered;
  }

  async getClassById(id: string): Promise<PilatesClass | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockClasses.find(c => c.id === id) || null;
  }

  // Coaches
  async getCoaches(): Promise<Coach[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return mockCoaches;
  }

  async getCoachById(id: string): Promise<Coach | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCoaches.find(c => c.id === id) || null;
  }

  async getCoachClasses(coachId: string): Promise<PilatesClass[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockClasses.filter(c => c.coachId === coachId);
  }

  // Bookings
  async createBooking(userId: string, booking: BookingRequest): Promise<Booking> {
    await new Promise(resolve => setTimeout(resolve, 500));

    const pilatesClass = mockClasses.find(c => c.id === booking.classId);
    if (!pilatesClass) {
      throw new Error('Class not found');
    }

    if (pilatesClass.currentBookings >= pilatesClass.maxCapacity) {
      throw new Error('Class is full');
    }

    // Update mock data
    pilatesClass.currentBookings += 1;

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      classId: booking.classId,
      classScheduleId: booking.classScheduleId,
      classDate: booking.classDate,
      status: 'confirmed',
      bookedAt: new Date(),
    };

    return newBooking;
  }

  async getUserBookings(userId: string): Promise<Booking[]> {
    await new Promise(resolve => setTimeout(resolve, 400));
    // In a real app, this would fetch from the backend
    return [];
  }

  async cancelBooking(bookingId: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 300));
    // In a real app, this would make an API call
  }
}

export const pilatesService = new PilatesService();
