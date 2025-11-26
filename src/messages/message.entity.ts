export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  FILE = 'FILE',
}

export enum MessageStatus {
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  READ = 'READ',
  FAILED = 'FAILED',
}

export class MessageAttachment {
  id: number;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;

  constructor(partial: Partial<MessageAttachment>) {
    Object.assign(this, partial);
  }
}

export class Message {
  id: number;
  conversationId: number;
  senderId: number;
  receiverId: number;
  adId?: number;
  content: string;
  messageType: MessageType;
  status: MessageStatus;
  sentAt: string;
  readAt?: string;
  attachments: MessageAttachment[];

  constructor(partial: Partial<Message>) {
    Object.assign(this, partial);
    this.attachments = this.attachments || [];
  }
}

export class Conversation {
  id: number;
  participants: number[];
  adId?: number;
  adTitle?: string;
  lastMessage: Message;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;

  constructor(partial: Partial<Conversation>) {
    Object.assign(this, partial);
  }
}
