import { IsNumber, IsString, IsBoolean, IsOptional, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import type { SearchFilters } from '../search.entity';

export class SaveSearchDto {
  @ApiProperty()
  @IsNumber()
  userId: number;

  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsObject()
  filters: Record<string, any>;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  emailNotifications?: boolean;
}
