export enum VerificationStatus {
  UNVERIFIED = 'UNVERIFIED',
  EMAIL_VERIFIED = 'EMAIL_VERIFIED',
  PHONE_VERIFIED = 'PHONE_VERIFIED',
  FULLY_VERIFIED = 'FULLY_VERIFIED',
}

export class UserPreferences {
  emailNotifications: boolean;
  smsNotifications: boolean;
  marketingEmails: boolean;
  showEmail: boolean;
  showPhoneNumber: boolean;

  constructor(partial: Partial<UserPreferences>) {
    Object.assign(this, partial);
  }
}

export class UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  avatar: string;
  bio: string;
  location: string;
  website?: string;
  joinedDate: string;
  lastLoginDate: string;
  totalAds: number;
  activeAds: number;
  rating: number;
  reviewCount: number;
  verificationStatus: VerificationStatus;
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;

  constructor(partial: Partial<UserProfile>) {
    Object.assign(this, partial);
  }
}
