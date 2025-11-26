import { Controller, Get, Post, Put, Delete, Body, Param, ParseIntPipe, Req } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { MessagesService } from './messages.service';
import { SendMessageDto } from './dto/send-message.dto';
import { ApiResponse } from '../common/api-response';
import { Message, Conversation } from './message.entity';

@ApiTags('messages')
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Get('conversations/:userId')
  @ApiOperation({ summary: 'Get user conversations' })
  getConversations(@Param('userId', ParseIntPipe) userId: number): ApiResponse<Conversation[]> {
    return ApiResponse.success(this.messagesService.getConversations(userId));
  }

  @Get('conversations/detail/:conversationId')
  @ApiOperation({ summary: 'Get conversation details' })
  getConversation(@Param('conversationId', ParseIntPipe) conversationId: number): ApiResponse<Conversation> {
    return ApiResponse.success(this.messagesService.getConversation(conversationId));
  }

  @Get('conversation/:conversationId')
  @ApiOperation({ summary: 'Get messages in conversation' })
  getMessages(@Param('conversationId', ParseIntPipe) conversationId: number): ApiResponse<Message[]> {
    return ApiResponse.success(this.messagesService.getMessages(conversationId));
  }

  @Get('unread/:userId')
  @ApiOperation({ summary: 'Get unread message count' })
  getUnreadCount(@Param('userId', ParseIntPipe) userId: number): ApiResponse<number> {
    return ApiResponse.success(this.messagesService.getUnreadCount(userId));
  }

  @Post()
  @ApiOperation({ summary: 'Send a message' })
  sendMessage(@Body() dto: SendMessageDto, @Req() req: any): ApiResponse<Message> {
    const senderId = req.user?.id || 1;
    return ApiResponse.success(this.messagesService.sendMessage(senderId, dto));
  }

  @Put(':messageId/read')
  @ApiOperation({ summary: 'Mark message as read' })
  markAsRead(@Param('messageId', ParseIntPipe) messageId: number): ApiResponse<Message> {
    return ApiResponse.success(this.messagesService.markAsRead(messageId));
  }

  @Delete(':messageId')
  @ApiOperation({ summary: 'Delete a message' })
  deleteMessage(@Param('messageId', ParseIntPipe) messageId: number): { success: boolean; message: string } {
    this.messagesService.deleteMessage(messageId);
    return { success: true, message: 'Message deleted successfully' };
  }
}
