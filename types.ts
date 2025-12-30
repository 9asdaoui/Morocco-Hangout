export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  interests: string[];
  isOnline: boolean;
  lastSeen?: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatarUrl: string;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  isLiked: boolean; // Current user liked status
  comments: Comment[];
  shares: number;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId?: string; // For 1:1
  groupId?: string; // For group
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'system';
}

export interface ChatSession {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  isGroup: boolean;
  name?: string; // For group chats
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'friend_request' | 'recommendation' | 'event';
  actor: User; // Who triggered it
  title: string; // "Liked your post"
  message: string; // "Great photo!"
  targetId?: string; // ID of post/event
  timestamp: string;
  read: boolean;
}

export enum AppView {
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  HOME = 'HOME',
  NOTIFICATIONS = 'NOTIFICATIONS',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE',
  MATCHING = 'MATCHING'
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}