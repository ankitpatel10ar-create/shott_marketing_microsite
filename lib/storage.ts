import { User, OTPSession } from './types';

// In-memory storage (replace with database in production)
let users: User[] = [];
let otpSessions: Map<string, OTPSession> = new Map();

export const userStorage = {
  // Create a new user
  create: (user: User): User => {
    users.push(user);
    return user;
  },

  // Get all users
  getAll: (): User[] => {
    return users;
  },

  // Get users by location
  getByLocation: (location: string): User[] => {
    return users.filter(user => user.location === location);
  },

  // Check if mobile number exists
  existsByMobile: (mobile: string): boolean => {
    return users.some(user => user.mobile === mobile);
  },

  // Get user by mobile
  getByMobile: (mobile: string): User | undefined => {
    return users.find(user => user.mobile === mobile);
  },
};

export const otpStorage = {
  // Set OTP for a mobile number
  set: (mobile: string, otp: string): void => {
    otpSessions.set(mobile, {
      mobile,
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
      attempts: 0,
    });
  },

  // Get OTP session
  get: (mobile: string): OTPSession | undefined => {
    return otpSessions.get(mobile);
  },

  // Verify OTP
  verify: (mobile: string, otp: string): boolean => {
    const session = otpSessions.get(mobile);
    
    if (!session) return false;
    
    // Check if expired
    if (Date.now() > session.expiresAt) {
      otpSessions.delete(mobile);
      return false;
    }

    // Increment attempts
    session.attempts += 1;

    // Check if OTP matches
    if (session.otp === otp) {
      otpSessions.delete(mobile);
      return true;
    }

    // Max 3 attempts
    if (session.attempts >= 3) {
      otpSessions.delete(mobile);
    }

    return false;
  },

  // Delete OTP session
  delete: (mobile: string): void => {
    otpSessions.delete(mobile);
  },
};

// Helper to generate coupon code
export function generateCouponCode(location: string): string {
  const locationPrefix = location.split('-')[0].toUpperCase().slice(0, 3);
  const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${locationPrefix}${randomCode}`;
}

// Helper to generate OTP
export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

