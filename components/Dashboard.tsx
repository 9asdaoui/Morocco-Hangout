import React, { useEffect, useState } from 'react';
import { mockApi, MOCK_NOTIFICATIONS } from '../services/mockBackend';
import { Notification } from '../types';
import { Bell, UserPlus, Calendar, ArrowRight, TrendingUp, Users, Eye } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { Card } from './ui/Common';

export const Dashboard: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { showToast } = useToast();

  useEffect(() => {
    // Simulate fetching notifications
    setNotifications(MOCK_NOTIFICATIONS);
  }, []);

  const handleAction = (id: string) => {
    showToast("Action triggered!", "info");
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="h-full overflow-y-auto p-6 md:p-8 space-y-8 animate-fade-in custom-scrollbar">
      <div className="flex justify-between items-end mb-6">
        <div>
           <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400">
             Good Evening, Youssef
           </h1>
           <p className="text-gray-500 dark:text-gray-400 mt-1">Here's what's happening in your circle.</p>
        </div>
        <div className="hidden md:block text-sm font-medium text-gray-500 bg-white/50 dark:bg-black/20 px-4 py-2 rounded-full backdrop-blur-md">
           Casablanca, Morocco
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="relative overflow-hidden rounded-2xl p-6 text-white shadow-lg group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-600"></div>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10">
             <div className="flex justify-between items-start">
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"><Users size={20} /></div>
               <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">+12%</span>
             </div>
             <p className="mt-4 text-3xl font-bold">1,234</p>
             <p className="text-white/80 text-sm">Total Connections</p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl p-6 text-white shadow-lg group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500"></div>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10">
             <div className="flex justify-between items-start">
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"><TrendingUp size={20} /></div>
               <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full">Active</span>
             </div>
             <p className="mt-4 text-3xl font-bold">85%</p>
             <p className="text-white/80 text-sm">Response Rate</p>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl p-6 text-white shadow-lg group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-500"></div>
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10">
             <div className="flex justify-between items-start">
               <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"><Eye size={20} /></div>
             </div>
             <p className="mt-4 text-3xl font-bold">42</p>
             <p className="text-white/80 text-sm">Profile Views</p>
          </div>
        </div>
      </div>

      {/* Notifications Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <Card className="lg:col-span-2 min-h-[300px]">
           <div className="flex items-center gap-3 mb-6">
             <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
                <Bell size={20} />
             </div>
             <h3 className="text-lg font-bold">Recent Activity</h3>
           </div>
           
           <div className="space-y-4">
             {notifications.map((notif, i) => (
               <div key={notif.id} className="group flex items-center gap-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 border border-transparent hover:border-gray-100 dark:hover:border-gray-700 transition-all duration-300 animate-slide-up" style={{animationDelay: `${i * 100}ms`}}>
                 <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm
                   ${notif.type === 'friend_request' ? 'bg-gradient-to-br from-blue-100 to-indigo-100 text-blue-600' : ''}
                   ${notif.type === 'event' ? 'bg-gradient-to-br from-orange-100 to-amber-100 text-orange-600' : ''}
                 `}>
                   {notif.type === 'friend_request' && <UserPlus size={20} />}
                   {notif.type === 'event' && <Calendar size={20} />}
                 </div>
                 <div className="flex-1 min-w-0">
                   <h4 className="font-semibold text-gray-900 dark:text-white truncate">{notif.title}</h4>
                   <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{notif.message}</p>
                 </div>
                 <span className="text-xs text-gray-400 whitespace-nowrap">{new Date(notif.timestamp).toLocaleDateString()}</span>
                 <button onClick={() => handleAction(notif.id)} className="p-2 rounded-full text-gray-400 hover:text-teal-500 hover:bg-teal-50 dark:hover:bg-teal-900/20 opacity-0 group-hover:opacity-100 transition-all">
                   <ArrowRight size={18} />
                 </button>
               </div>
             ))}
             {notifications.length === 0 && (
                <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-3">
                    <Bell size={24} className="opacity-50" />
                  </div>
                  <p>All caught up!</p>
                </div>
             )}
           </div>
         </Card>

         <Card className="bg-gradient-to-br from-gray-900 to-slate-800 text-white border-none relative overflow-hidden">
            {/* Abstract Background shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-2">Pro Features</h3>
                <p className="text-gray-400 text-sm">Unlock unlimited icebreakers and see who viewed your profile.</p>
              </div>
              
              <div className="mt-8 space-y-4">
                 <div className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">✓</div>
                    Priority Matching
                 </div>
                 <div className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">✓</div>
                    Ad-free Experience
                 </div>
                 <div className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400">✓</div>
                    AI Conversation Coach
                 </div>
              </div>

              <button className="mt-8 w-full py-3 bg-white text-gray-900 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg">
                Upgrade Now
              </button>
            </div>
         </Card>
      </div>
    </div>
  );
};