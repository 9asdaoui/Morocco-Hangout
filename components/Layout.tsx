import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { AppView } from '../types';
import { mockApi } from '../services/mockBackend';
import { 
  LogOut, MessageSquare, User as UserIcon, 
  Home as HomeIcon, Moon, Sun, Menu, X, Bell, Compass
} from 'lucide-react';
import { Avatar } from './ui/Common';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  // Mock counts for badges
  const [counts, setCounts] = useState({ messages: 0, notifications: 0 });

  useEffect(() => {
    // In a real app, this would be a websocket listener or context subscription
    const loadCounts = async () => {
      const chats = await mockApi.getChats();
      const notifs = await mockApi.getNotifications();
      const unreadChats = chats.reduce((acc, chat) => acc + chat.unreadCount, 0);
      const unreadNotifs = notifs.filter(n => !n.read).length;
      setCounts({ messages: unreadChats, notifications: unreadNotifs });
    };
    loadCounts();
  }, [currentView]); // Refresh when view changes for demo purposes

  const navItems = [
    { id: AppView.HOME, label: 'Home', icon: HomeIcon, count: 0 },
    { id: AppView.NOTIFICATIONS, label: 'Activity', icon: Bell, count: counts.notifications },
    { id: AppView.CHAT, label: 'Chat', icon: MessageSquare, count: counts.messages },
    { id: AppView.MATCHING, label: 'Discover', icon: Compass, count: 0 },
    { id: AppView.PROFILE, label: 'Profile', icon: UserIcon, count: 0 },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden p-0 md:p-4 gap-4">
      {/* Desktop Floating Dock (Left) */}
      <aside className="hidden md:flex flex-col w-24 h-full glass-panel rounded-3xl items-center py-8 justify-between z-20 transition-all duration-300 shadow-2xl">
        <div className="flex flex-col items-center gap-8 w-full">
          {/* Brand */}
          <div className="w-12 h-12 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-500/30">
            M
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col gap-4 w-full px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`group relative w-full aspect-square flex items-center justify-center rounded-2xl transition-all duration-300
                    ${isActive 
                      ? 'bg-gradient-to-br from-teal-500 to-emerald-500 text-white shadow-lg shadow-teal-500/20 scale-110' 
                      : 'text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-white/10'
                    }`}
                >
                  <Icon size={22} className={isActive ? 'animate-pulse' : ''} />
                  
                  {/* Badge */}
                  {item.count > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-gray-900">
                      {item.count}
                    </span>
                  )}

                  {/* Tooltip */}
                  <span className="absolute left-full ml-4 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-6 mb-4">
           {/* Theme Toggle */}
           <button 
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white/50 dark:bg-black/20 text-gray-600 dark:text-gray-300 hover:scale-110 transition-transform"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {/* User Avatar / Logout */}
          <div className="relative group cursor-pointer" onClick={logout}>
            {user && <Avatar src={user.avatarUrl} alt={user.username} size="md" />}
            <div className="absolute inset-0 bg-red-500/80 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
              <LogOut size={18} />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 glass-panel z-50 flex items-center justify-between px-4 border-b-0 shadow-lg">
         <div className="w-10 h-10 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">M</div>
         <span className="font-bold text-lg dark:text-white capitalize">{currentView.toLowerCase()}</span>
         <button onClick={toggleTheme} className="p-2">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
         </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 h-full md:rounded-3xl glass-panel relative overflow-hidden flex flex-col pt-16 md:pt-0 shadow-2xl border-0 md:border">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-6 left-4 right-4 h-16 glass-panel rounded-full z-50 flex items-center justify-around shadow-2xl border border-white/20">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`p-3 rounded-full transition-all duration-300 relative
                ${isActive ? 'text-teal-600 dark:text-teal-400 -translate-y-2 bg-white dark:bg-gray-800 shadow-lg' : 'text-gray-500'}`}
            >
              <div className="relative">
                <Icon size={24} />
                {item.count > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white shadow-sm ring-1 ring-white dark:ring-gray-900">
                      {item.count}
                    </span>
                )}
              </div>
              {isActive && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-teal-500 rounded-full"></span>}
            </button>
          );
        })}
        <button onClick={logout} className="p-3 text-red-500/70 hover:text-red-600">
           <LogOut size={22} />
        </button>
      </nav>
    </div>
  );
};