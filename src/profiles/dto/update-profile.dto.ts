import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsString()
  phoneNumber: string;

  @ApiProperty()
  @IsString()
  bio: string;

  @ApiProperty()
  @IsString()
  location: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  website?: string;
}

export class UpdatePreferencesDto {
  @ApiProperty()
  @IsBoolean()
  emailNotifications: boolean;

  @ApiProperty()
  @IsBoolean()
  smsNotifications: boolean;

  @ApiProperty()
  @IsBoolean()
  marketingEmails: boolean;

  @ApiProperty()
  @IsBoolean()
  showEmail: boolean;

  @ApiProperty()
  @IsBoolean()
  showPhoneNumber: boolean;
}

export class VerifyEmailDto {
  @ApiProperty()
  @IsString()
  token: string;
}
