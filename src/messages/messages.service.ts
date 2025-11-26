import { Injectable, NotFoundException } from '@nestjs/common';
import { Message, Conversation, MessageType, MessageStatus } from './message.entity';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class MessagesService {
  private messages: Message[] = [
    new Message({
      id: 1,
      conversationId: 1,
      senderId: 2,
      receiverId: 1,
      adId: 1,
      content: 'Hi, is this iPhone still available?',
      messageType: MessageType.TEXT,
      status: MessageStatus.READ,
      sentAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      readAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      attachments: [],
    }),
    new Message({
      id: 2,
      conversationId: 1,
      senderId: 1,
      receiverId: 2,
      adId: 1,
      content: 'Yes, it is! Would you like to see more pictures?',
      messageType: MessageType.TEXT,
      status: MessageStatus.READ,
      sentAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      readAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      attachments: [],
    }),
    new Message({
      id: 3,
      conversationId: 1,
      senderId: 2,
      receiverId: 1,
      adId: 1,
      content: 'That would be great, thank you!',
      messageType: MessageType.TEXT,
      status: MessageStatus.DELIVERED,
      sentAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      attachments: [],
    }),
  ];

  private conversations: Conversation[] = [
    new Conversation({
      id: 1,
      participants: [1, 2],
      adId: 1,
      adTitle: 'iPhone 14 Pro Max - Like New',
      lastMessage: this.messages[2],
      unreadCount: 1,
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    }),
  ];

  private messageIdCounter = 4;
  private conversationIdCounter = 2;

  getConversations(userId: number): Conversation[] {
    return this.conversations.filter((c) => c.participants.includes(userId));
  }

  getConversation(conversationId: number): Conversation {
    const conversation = this.conversations.find((c) => c.id === conversationId);
    if (!conversation) throw new NotFoundException(`Conversation ${conversationId} not found`);
    return conversation;
  }

  getMessages(conversationId: number): Message[] {
    return this.messages.filter((m) => m.conversationId === conversationId);
  }

  sendMessage(senderId: number, dto: SendMessageDto): Message {
    let conversation = this.conversations.find(
      (c) => c.participants.includes(senderId) && c.participants.includes(dto.receiverId),
    );

    if (!conversation) {
      conversation = new Conversation({
        id: this.conversationIdCounter++,
        participants: [senderId, dto.receiverId],
        adId: dto.adId,
        adTitle: dto.adId ? `Ad #${dto.adId}` : undefined,
        unreadCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      this.conversations.push(conversation);
    }

    const message = new Message({
      id: this.messageIdCounter++,
      conversationId: conversation.id,
      senderId,
      receiverId: dto.receiverId,
      adId: dto.adId,
      content: dto.content,
      messageType: dto.messageType,
      status: MessageStatus.SENT,
      sentAt: new Date().toISOString(),
      attachments: [],
    });

    this.messages.push(message);
    conversation.lastMessage = message;
    conversation.unreadCount++;
    conversation.updatedAt = new Date().toISOString();

    return message;
  }

  markAsRead(messageId: number): Message {
    const message = this.messages.find((m) => m.id === messageId);
    if (!message) throw new NotFoundException(`Message ${messageId} not found`);
    message.status = MessageStatus.READ;
    message.readAt = new Date().toISOString();
    return message;
  }

  deleteMessage(messageId: number): void {
    const index = this.messages.findIndex((m) => m.id === messageId);
    if (index === -1) throw new NotFoundException(`Message ${messageId} not found`);
    this.messages.splice(index, 1);
  }

  getUnreadCount(userId: number): number {
    return this.messages.filter(
      (m) => m.receiverId === userId && m.status !== MessageStatus.READ,
    ).length;
  }
}
