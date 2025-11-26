import { IsNumber, IsString, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MessageType } from '../message.entity';

export class SendMessageDto {
  @ApiProperty()
  @IsNumber()
  receiverId: number;

  @ApiProperty()
  @IsString()
  content: string;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  adId?: number;

  @ApiProperty({ enum: MessageType })
  @IsEnum(MessageType)
  messageType: MessageType;
}
