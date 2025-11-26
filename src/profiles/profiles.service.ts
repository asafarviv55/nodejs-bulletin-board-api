import { Injectable, NotFoundException } from '@nestjs/common';
import { UserProfile, UserPreferences, VerificationStatus } from './profile.entity';
import { UpdateProfileDto, UpdatePreferencesDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  private profiles: UserProfile[] = [
    new UserProfile({
      id: 1,
      username: 'johndoe',
      email: 'john@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phoneNumber: '+1234567890',
      avatar: '/avatars/john.jpg',
      bio: 'Tech enthusiast and gadget collector',
      location: 'New York, NY',
      website: 'https://johndoe.com',
      joinedDate: '2023-01-15',
      lastLoginDate: new Date().toISOString(),
      totalAds: 25,
      activeAds: 8,
      rating: 4.8,
      reviewCount: 42,
      verificationStatus: VerificationStatus.FULLY_VERIFIED,
      preferences: new UserPreferences({
        emailNotifications: true,
        smsNotifications: false,
        marketingEmails: true,
        showEmail: false,
        showPhoneNumber: true,
      }),
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: new Date().toISOString(),
    }),
    new UserProfile({
      id: 2,
      username: 'janesmith',
      email: 'jane@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      phoneNumber: '+0987654321',
      avatar: '/avatars/jane.jpg',
      bio: 'Vintage furniture lover',
      location: 'Los Angeles, CA',
      joinedDate: '2023-03-20',
      lastLoginDate: new Date().toISOString(),
      totalAds: 15,
      activeAds: 5,
      rating: 4.6,
      reviewCount: 28,
      verificationStatus: VerificationStatus.EMAIL_VERIFIED,
      preferences: new UserPreferences({
        emailNotifications: true,
        smsNotifications: true,
        marketingEmails: false,
        showEmail: true,
        showPhoneNumber: false,
      }),
      createdAt: '2023-03-20T14:30:00Z',
      updatedAt: new Date().toISOString(),
    }),
  ];

  private currentUserId = 1;

  getProfile(userId: number): UserProfile {
    const profile = this.profiles.find((p) => p.id === userId);
    if (!profile) throw new NotFoundException(`Profile ${userId} not found`);
    return profile;
  }

  getCurrentUserProfile(): UserProfile {
    return this.getProfile(this.currentUserId);
  }

  updateProfile(userId: number, dto: UpdateProfileDto): UserProfile {
    const profile = this.getProfile(userId);
    Object.assign(profile, dto, { updatedAt: new Date().toISOString() });
    return profile;
  }

  updatePreferences(userId: number, preferences: UpdatePreferencesDto): UserProfile {
    const profile = this.getProfile(userId);
    profile.preferences = new UserPreferences(preferences);
    profile.updatedAt = new Date().toISOString();
    return profile;
  }

  uploadAvatar(userId: number, fileName: string): UserProfile {
    const profile = this.getProfile(userId);
    profile.avatar = `/avatars/${fileName}`;
    profile.updatedAt = new Date().toISOString();
    return profile;
  }

  verifyEmail(userId: number, token: string): UserProfile {
    const profile = this.getProfile(userId);
    if (token === 'valid-token') {
      if (profile.verificationStatus === VerificationStatus.UNVERIFIED) {
        profile.verificationStatus = VerificationStatus.EMAIL_VERIFIED;
      } else if (profile.verificationStatus === VerificationStatus.PHONE_VERIFIED) {
        profile.verificationStatus = VerificationStatus.FULLY_VERIFIED;
      }
      profile.updatedAt = new Date().toISOString();
    }
    return profile;
  }
}
