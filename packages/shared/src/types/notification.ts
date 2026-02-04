export type NotificationChannel = 'push' | 'sms' | 'email' | 'whatsapp';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  channel: NotificationChannel;
  data?: Record<string, any>;
  isRead: boolean;
  readAt?: string;
  sentAt?: string;
  createdAt: string;
}
