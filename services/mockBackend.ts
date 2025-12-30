import { User, ChatSession, Message, Notification, Post } from '../types';

// Simulation delay to mimic network latency
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const MOCK_USER: User = {
  id: 'u1',
  username: 'youssef_dev',
  email: 'youssef@example.com',
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&h=200',
  bio: 'Full Stack Dev from Casablanca. Love coffee and surfing.',
  interests: ['Coding', 'Surfing', 'Coffee', 'Travel'],
  isOnline: true,
};

export const MOCK_USERS: User[] = [
  MOCK_USER,
  {
    id: 'u2',
    username: 'sarah_design',
    email: 'sarah@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=200&h=200',
    bio: 'Graphic Designer from Marrakech.',
    interests: ['Design', 'Art', 'Photography', 'Travel'],
    isOnline: true,
  },
  {
    id: 'u3',
    username: 'amin_travels',
    email: 'amin@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=200&h=200',
    bio: 'Explorer. Always looking for the next adventure.',
    interests: ['Hiking', 'Travel', 'Food', 'Music'],
    isOnline: false,
    lastSeen: '2 hours ago'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    author: MOCK_USERS[1],
    content: 'Just arrived in Chefchaouen! The blue pearl is absolutely magical today. 💙 #TravelMorocco #Chefchaouen',
    imageUrl: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=800&q=80',
    likes: 124,
    isLiked: false,
    comments: [
      {
        id: 'cm1',
        userId: 'u3',
        username: 'amin_travels',
        avatarUrl: MOCK_USERS[2].avatarUrl!,
        content: 'One of my favorite places! Enjoy the tea.',
        timestamp: new Date(Date.now() - 3600000).toISOString()
      }
    ],
    shares: 12,
    timestamp: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 'p2',
    author: MOCK_USERS[2],
    content: 'Does anyone know a good place for live Jazz music in Casablanca this weekend? 🎷',
    likes: 45,
    isLiked: true,
    comments: [],
    shares: 2,
    timestamp: new Date(Date.now() - 18000000).toISOString()
  }
];

export const MOCK_CHATS: ChatSession[] = [
  {
    id: 'c1',
    participants: [MOCK_USERS[1]],
    unreadCount: 3,
    isGroup: false,
    lastMessage: {
      id: 'm10',
      senderId: 'u2',
      content: 'Are you going to the tech meetup?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: 'delivered',
      type: 'text'
    }
  },
  {
    id: 'c2',
    participants: [MOCK_USERS[2]],
    unreadCount: 0,
    isGroup: false,
    lastMessage: {
      id: 'm20',
      senderId: 'u1',
      content: 'That sounds awesome, let me know!',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: 'read',
      type: 'text'
    }
  }
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  'c1': [
    {
      id: 'm1',
      senderId: 'u1',
      content: 'Hey Sarah, how are you?',
      timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      status: 'read',
      type: 'text'
    },
    {
      id: 'm10',
      senderId: 'u2',
      content: 'Are you going to the tech meetup?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: 'delivered',
      type: 'text'
    }
  ],
  'c2': []
};

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'friend_request',
    actor: MOCK_USERS[2],
    title: 'New Friend Request',
    message: 'Amin wants to connect with you.',
    timestamp: new Date().toISOString(),
    read: false
  },
  {
    id: 'n2',
    type: 'like',
    actor: MOCK_USERS[1],
    title: 'New Like',
    message: 'Sarah liked your photo from Agadir.',
    targetId: 'p3',
    timestamp: new Date(Date.now() - 1200000).toISOString(),
    read: false
  },
  {
    id: 'n3',
    type: 'comment',
    actor: MOCK_USERS[1],
    title: 'New Comment',
    message: 'Sarah commented: "This looks amazing!"',
    targetId: 'p1',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    read: true
  },
  {
    id: 'n4',
    type: 'recommendation',
    actor: { ...MOCK_USER, username: 'System', avatarUrl: '' },
    title: 'AI Recommendation',
    message: 'We found a new match based on your love for Surfing!',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    read: true
  }
];

// Mock API Methods
export const mockApi = {
  login: async (email: string, password: string): Promise<{ token: string, user: User }> => {
    await delay(800);
    if (email === 'fail@test.com') throw new Error('Invalid credentials');
    return { token: 'fake-jwt-token-123', user: MOCK_USER };
  },

  getPosts: async (): Promise<Post[]> => {
    await delay(600);
    return MOCK_POSTS;
  },

  getChats: async (): Promise<ChatSession[]> => {
    await delay(500);
    return MOCK_CHATS;
  },

  getMessages: async (chatId: string): Promise<Message[]> => {
    await delay(300);
    return MOCK_MESSAGES[chatId] || [];
  },

  sendMessage: async (chatId: string, content: string): Promise<Message> => {
    await delay(200);
    const newMessage: Message = {
      id: `m${Date.now()}`,
      senderId: MOCK_USER.id,
      content,
      timestamp: new Date().toISOString(),
      status: 'sent',
      type: 'text'
    };
    if (!MOCK_MESSAGES[chatId]) MOCK_MESSAGES[chatId] = [];
    MOCK_MESSAGES[chatId].push(newMessage);
    return newMessage;
  },
  
  getNotifications: async (): Promise<Notification[]> => {
    await delay(400);
    return MOCK_NOTIFICATIONS;
  }
};