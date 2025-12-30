import React, { useEffect, useState } from 'react';
import { mockApi } from '../services/mockBackend';
import { Notification } from '../types';
import { Avatar, Card, Button } from './ui/Common';
import { Heart, MessageCircle, UserPlus, Star, Calendar } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchNotifs = async () => {
      const data = await mockApi.getNotifications();
      setNotifications(data);
    };
    fetchNotifs();
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const getIcon = (type: Notification['type']) => {
    switch(type) {
      case 'like': return <Heart size={18} className="fill-white text-white" />;
      case 'comment': return <MessageCircle size={18} className="fill-white text-white" />;
      case 'friend_request': return <UserPlus size={18} className="text-white" />;
      case 'recommendation': return <Star size={18} className="fill-white text-white" />;
      case 'event': return <Calendar size={18} className="text-white" />;
    }
  };

  const getColor = (type: Notification['type']) => {
    switch(type) {
      case 'like': return 'bg-red-500';
      case 'comment': return 'bg-blue-500';
      case 'friend_request': return 'bg-teal-500';
      case 'recommendation': return 'bg-purple-500';
      case 'event': return 'bg-orange-500';
    }
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-4 md:p-8 pb-28 md:pb-8 animate-fade-in max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h2>
        <button 
          onClick={() => setNotifications(prev => prev.map(n => ({...n, read: true})))}
          className="text-sm text-teal-600 dark:text-teal-400 font-medium hover:underline"
        >
          Mark all as read
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((notif, i) => (
          <div 
            key={notif.id}
            onClick={() => markAsRead(notif.id)}
            className={`
              relative group p-4 rounded-2xl flex items-start gap-4 transition-all duration-300 cursor-pointer
              ${notif.read ? 'bg-white/40 dark:bg-black/20 hover:bg-white/60' : 'bg-white dark:bg-gray-800 shadow-lg scale-[1.01] border-l-4 border-teal-500'}
              glass-panel border-0
            `}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="relative">
              <Avatar src={notif.actor.avatarUrl} alt={notif.actor.username} size="md" />
              <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full ${getColor(notif.type)} border-2 border-white dark:border-gray-900`}>
                {getIcon(notif.type)}
              </div>
            </div>

            <div className="flex-1 min-w-0">
               <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {notif.type === 'friend_request' ? (
                       <span><span className="text-teal-600 dark:text-teal-400">@{notif.actor.username}</span> sent a request</span>
                    ) : (
                       notif.title
                    )}
                  </h4>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-2">2m</span>
               </div>
               <p className={`text-sm mt-1 truncate ${notif.read ? 'text-gray-500' : 'text-gray-800 dark:text-gray-200 font-medium'}`}>
                 {notif.message}
               </p>

               {notif.type === 'friend_request' && !notif.read && (
                 <div className="flex gap-3 mt-3">
                    <Button size="sm" className="py-1 px-3 text-xs">Accept</Button>
                    <Button size="sm" variant="ghost" className="py-1 px-3 text-xs bg-gray-200 dark:bg-white/10">Delete</Button>
                 </div>
               )}
            </div>
            
            {!notif.read && (
              <div className="absolute top-1/2 right-4 -translate-y-1/2 w-2 h-2 bg-teal-500 rounded-full"></div>
            )}
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-20 opacity-50">
            <div className="w-16 h-16 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={24} />
            </div>
            <p>No notifications yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};