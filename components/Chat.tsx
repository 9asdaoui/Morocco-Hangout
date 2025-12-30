import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { mockApi } from '../services/mockBackend';
import { generateIcebreaker } from '../services/geminiService';
import { ChatSession, Message } from '../types';
import { Avatar, Button } from './ui/Common';
import { Send, Wand2, Phone, Video, MoreHorizontal, ChevronLeft, Search } from 'lucide-react';

export const Chat: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [isGeneratingIcebreaker, setIsGeneratingIcebreaker] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    if (activeSessionId) {
      loadMessages(activeSessionId);
    }
  }, [activeSessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadSessions = async () => {
    try {
      const data = await mockApi.getChats();
      setSessions(data);
      if (data.length > 0 && !activeSessionId && window.innerWidth > 768) {
        setActiveSessionId(data[0].id);
      }
    } catch (err) {
      showToast("Failed to load chats", "error");
    }
  };

  const loadMessages = async (sessionId: string) => {
    setIsLoadingMessages(true);
    try {
      const data = await mockApi.getMessages(sessionId);
      setMessages(data);
    } catch (err) {
      showToast("Failed to load messages", "error");
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeSessionId) return;

    const tempText = inputText;
    setInputText(''); 

    try {
      const sentMsg = await mockApi.sendMessage(activeSessionId, tempText);
      setMessages(prev => [...prev, sentMsg]);
    } catch (err) {
      setInputText(tempText);
      showToast("Failed to send message", "error");
    }
  };

  const handleIcebreaker = async () => {
    if (!user || !activeSession) return;
    
    setIsGeneratingIcebreaker(true);
    try {
      const otherUser = activeSession.participants.find(p => p.id !== user.id);
      if (!otherUser) return;

      const icebreaker = await generateIcebreaker(
        user.interests,
        otherUser.interests
      );
      setInputText(icebreaker);
      showToast("Icebreaker generated!", "success");
    } catch (err) {
      showToast("Could not generate icebreaker", "error");
    } finally {
      setIsGeneratingIcebreaker(false);
    }
  };

  const activeSession = sessions.find(s => s.id === activeSessionId);
  const otherParticipant = activeSession?.participants.find(p => p.id !== user?.id);

  return (
    <div className="flex h-full w-full relative overflow-hidden animate-fade-in">
      {/* Sidebar List */}
      <div className={`
        absolute inset-0 md:relative md:w-80 flex flex-col z-10 
        bg-white/80 dark:bg-gray-900/80 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none
        transition-transform duration-300 md:translate-x-0 md:border-r border-white/10
        ${activeSessionId ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}
      `}>
        <div className="p-4">
          <h2 className="text-2xl font-bold mb-4 px-2">Messages</h2>
          <div className="relative">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
             <input 
               placeholder="Search..." 
               className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 dark:bg-white/5 border-none focus:ring-2 focus:ring-teal-500/50 outline-none transition-all"
             />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-3 space-y-2 custom-scrollbar">
          {sessions.map(session => {
             const participant = session.participants.find(p => p.id !== user?.id) || session.participants[0];
             const isActive = activeSessionId === session.id;
             return (
               <div
                key={session.id}
                onClick={() => setActiveSessionId(session.id)}
                className={`p-3 flex items-center gap-3 rounded-2xl cursor-pointer transition-all duration-200
                  ${isActive 
                    ? 'bg-white shadow-lg dark:bg-white/10 scale-[1.02]' 
                    : 'hover:bg-white/40 dark:hover:bg-white/5'}`}
               >
                 <div className="relative">
                   <Avatar src={participant.avatarUrl} alt={participant.username} size="md" />
                   {participant.isOnline && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>}
                 </div>
                 <div className="flex-1 min-w-0">
                   <div className="flex justify-between items-center mb-0.5">
                     <h3 className="font-semibold text-gray-900 dark:text-white truncate">{participant.username}</h3>
                     <span className="text-[10px] text-gray-400 font-medium">09:41</span>
                   </div>
                   <p className={`text-sm truncate ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-gray-500 dark:text-gray-400'}`}>
                     {session.lastMessage?.content || 'Start a conversation'}
                   </p>
                 </div>
               </div>
             );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`
        flex-1 flex flex-col h-full absolute inset-0 md:relative z-0 bg-transparent
        transition-transform duration-300 md:translate-x-0
        ${activeSessionId ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
      `}>
        {activeSession ? (
          <>
            {/* Header */}
            <div className="h-20 px-6 flex items-center justify-between bg-white/40 dark:bg-black/20 backdrop-blur-md z-20 shadow-sm md:shadow-none">
               <div className="flex items-center gap-3">
                 <button onClick={() => setActiveSessionId(null)} className="md:hidden p-2 -ml-2 text-gray-600">
                    <ChevronLeft size={24} />
                 </button>
                 <Avatar src={otherParticipant?.avatarUrl} alt={otherParticipant?.username || 'User'} size="md" />
                 <div>
                   <h3 className="font-bold text-gray-900 dark:text-white">{otherParticipant?.username}</h3>
                   <span className="text-xs text-teal-600 dark:text-teal-400 font-medium">
                     {otherParticipant?.isOnline ? 'Active now' : 'Offline'}
                   </span>
                 </div>
               </div>
               <div className="flex items-center gap-2">
                 <button className="p-2.5 rounded-full bg-white/50 dark:bg-white/10 hover:bg-teal-50 text-gray-600 dark:text-gray-300 transition-colors">
                    <Phone size={18} />
                 </button>
                 <button className="p-2.5 rounded-full bg-white/50 dark:bg-white/10 hover:bg-teal-50 text-gray-600 dark:text-gray-300 transition-colors">
                    <Video size={18} />
                 </button>
                 <button className="p-2.5 rounded-full bg-white/50 dark:bg-white/10 hover:bg-teal-50 text-gray-600 dark:text-gray-300 transition-colors">
                    <MoreHorizontal size={18} />
                 </button>
               </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar scroll-smooth">
              {isLoadingMessages ? (
                <div className="flex justify-center pt-20">
                    <div className="animate-bounce p-3 bg-white/20 rounded-full backdrop-blur">
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-ping"></div>
                    </div>
                </div>
              ) : (
                messages.map((msg, idx) => {
                  const isMe = msg.senderId === user?.id;
                  const isSequence = idx > 0 && messages[idx-1].senderId === msg.senderId;
                  
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group animate-slide-up`}>
                      <div className={`
                        max-w-[75%] px-5 py-3 shadow-sm backdrop-blur-sm transition-all duration-200
                        ${isMe 
                          ? 'bg-gradient-to-br from-teal-500 to-emerald-600 text-white rounded-2xl rounded-tr-sm' 
                          : 'bg-white/80 dark:bg-gray-800/80 text-gray-800 dark:text-gray-100 rounded-2xl rounded-tl-sm border border-white/20'}
                        ${isSequence ? 'mt-1' : 'mt-4'}
                      `}>
                        <p className="leading-relaxed text-[15px]">{msg.content}</p>
                        <div className={`text-[10px] mt-1 text-right opacity-70`}>
                          {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 md:p-6 pb-28 md:pb-6 bg-white/40 dark:bg-black/20 backdrop-blur-md border-t border-white/10 transition-all">
               <form onSubmit={handleSendMessage} className="relative flex items-center gap-3 max-w-4xl mx-auto">
                 <button
                    type="button"
                    onClick={handleIcebreaker}
                    disabled={isGeneratingIcebreaker}
                    className={`p-3 rounded-xl transition-all duration-300 border border-purple-200 dark:border-purple-800 shadow-sm flex-shrink-0
                      ${isGeneratingIcebreaker 
                        ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-500 animate-pulse' 
                        : 'bg-white/80 dark:bg-gray-800/50 text-purple-600 hover:scale-105 hover:shadow-purple-500/20'}`}
                    title="AI Icebreaker"
                  >
                    <Wand2 size={20} />
                  </button>
                  
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Type a message..."
                      className="w-full pl-5 pr-14 py-4 rounded-2xl bg-white/80 dark:bg-gray-800/50 border border-transparent focus:border-teal-500/30 focus:bg-white dark:focus:bg-gray-800 outline-none transition-all shadow-sm focus:shadow-lg focus:shadow-teal-500/10 text-gray-800 dark:text-gray-100 placeholder-gray-400 text-base"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2">
                        <Button 
                          type="submit" 
                          size="sm"
                          className="!h-10 !w-10 !p-0 rounded-xl !bg-teal-500 hover:!bg-teal-600 shadow-md flex items-center justify-center"
                        >
                          <Send size={18} className="text-white ml-0.5" />
                        </Button>
                    </div>
                  </div>
               </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 opacity-60">
             <div className="w-24 h-24 bg-gradient-to-tr from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
                <Search size={40} className="text-gray-500 dark:text-gray-400" />
             </div>
             <h3 className="text-xl font-bold text-gray-700 dark:text-gray-200">Select a Conversation</h3>
             <p className="text-gray-500 mt-2 max-w-xs">Choose a friend from the sidebar or find a new match to start hanging out.</p>
          </div>
        )}
      </div>
    </div>
  );
};