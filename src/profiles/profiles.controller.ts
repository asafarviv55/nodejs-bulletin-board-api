import { Controller, Get, Put, Post, Body, Param, ParseIntPipe, UseInterceptors, UploadedFile } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { ProfilesService } from './profiles.service';
import { UpdateProfileDto, UpdatePreferencesDto, VerifyEmailDto } from './dto/update-profile.dto';
import { ApiResponse } from '../common/api-response';
import { UserProfile } from './profile.entity';

@ApiTags('profiles')
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current user profile' })
  getCurrentUserProfile(): ApiResponse<UserProfile> {
    return ApiResponse.success(this.profilesService.getCurrentUserProfile());
  }

  @Get(':userId')
  @ApiOperation({ summary: 'Get user profile' })
  getProfile(@Param('userId', ParseIntPipe) userId: number): ApiResponse<UserProfile> {
    return ApiResponse.success(this.profilesService.getProfile(userId));
  }

  @Put(':userId')
  @ApiOperation({ summary: 'Update user profile' })
  updateProfile(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: UpdateProfileDto,
  ): ApiResponse<UserProfile> {
    return ApiResponse.success(this.profilesService.updateProfile(userId, dto));
  }

  @Put(':userId/preferences')
  @ApiOperation({ summary: 'Update user preferences' })
  updatePreferences(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: UpdatePreferencesDto,
  ): ApiResponse<UserProfile> {
    return ApiResponse.success(this.profilesService.updatePreferences(userId, dto));
  }

  @Post(':userId/avatar')
  @ApiOperation({ summary: 'Upload avatar' })
  @ApiConsumes('multipart/form-data')
  uploadAvatar(@Param('userId', ParseIntPipe) userId: number): ApiResponse<UserProfile> {
    const fileName = `avatar_${userId}_${Date.now()}.jpg`;
    return ApiResponse.success(this.profilesService.uploadAvatar(userId, fileName));
  }

  @Post(':userId/verify-email')
  @ApiOperation({ summary: 'Verify email' })
  verifyEmail(
    @Param('userId', ParseIntPipe) userId: number,
    @Body() dto: VerifyEmailDto,
  ): ApiResponse<UserProfile> {
    return ApiResponse.success(this.profilesService.verifyEmail(userId, dto.token));
  }
}
