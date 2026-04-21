export interface User {
  id: number;
  name: string;
  mobile: string;
  location: string;
  coupon_code: string;
  created_at: string;
  otp_verified: boolean;
}

export interface OTPSession {
  mobile: string;
  otp: string;
  expiresAt: number;
  attempts: number;
}

export type Location = 'andheri-mumbai' | 'pune' | 'hyderabad' | 'nesco';

export const LOCATIONS: Record<Location, string> = {
  'andheri-mumbai': 'Mumbai - Andheri',
  'pune': 'Pune',
  'hyderabad': 'Hyderabad',
  'nesco': 'Mumbai - Nesco',
};

