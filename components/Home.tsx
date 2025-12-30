import React, { useEffect, useState } from 'react';
import { mockApi } from '../services/mockBackend';
import { Post, User } from '../types';
import { Avatar, Card, Button } from './ui/Common';
import { Heart, MessageCircle, Share2, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [shareModalOpen, setShareModalOpen] = useState<string | null>(null); // Post ID
  const { showToast } = useToast();

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await mockApi.getPosts();
        setPosts(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleLike = (postId: string) => {
    setPosts(current => current.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleShare = (type: 'profile' | 'chat') => {
    showToast(type === 'profile' ? "Shared to your profile!" : "Sent to chat!", "success");
    setShareModalOpen(null);
  };

  if (isLoading) {
     return (
        <div className="flex flex-col items-center justify-center h-full gap-4">
           <div className="w-full max-w-lg h-64 bg-white/50 dark:bg-white/5 rounded-2xl animate-pulse"></div>
           <div className="w-full max-w-lg h-64 bg-white/50 dark:bg-white/5 rounded-2xl animate-pulse"></div>
        </div>
     );
  }

  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-4 md:p-8 animate-fade-in pb-20 md:pb-8 relative">
      <div className="max-w-xl mx-auto space-y-8">
        {/* Create Post Widget */}
        <div className="glass-panel p-4 rounded-2xl flex gap-4 items-center">
           <Avatar src={user?.avatarUrl} alt={user?.username || ''} />
           <input 
             placeholder="What's on your mind?" 
             className="flex-1 bg-gray-100 dark:bg-white/5 border-none rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500/50 transition-all"
           />
        </div>

        {posts.map(post => (
          <Card key={post.id} className="p-0 overflow-hidden border-none shadow-xl">
             {/* Header */}
             <div className="p-4 flex justify-between items-center">
               <div className="flex items-center gap-3">
                 <div className="p-0.5 bg-gradient-to-tr from-teal-500 to-blue-500 rounded-full">
                    <div className="p-0.5 bg-white dark:bg-gray-900 rounded-full">
                        <Avatar src={post.author.avatarUrl} alt={post.author.username} size="md" />
                    </div>
                 </div>
                 <div>
                   <h3 className="font-bold text-gray-900 dark:text-white text-sm">{post.author.username}</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400">Casablanca • 2h ago</p>
                 </div>
               </div>
               <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                 <MoreHorizontal size={20} />
               </button>
             </div>

             {/* Content */}
             <div className="px-4 pb-2">
               <p className="text-gray-800 dark:text-gray-100 leading-relaxed mb-3">{post.content}</p>
             </div>

             {post.imageUrl && (
               <div className="relative w-full aspect-video bg-gray-100 dark:bg-gray-800">
                 <img src={post.imageUrl} alt="Post content" className="w-full h-full object-cover" />
               </div>
             )}

             {/* Actions */}
             <div className="p-4">
               <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-6">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-2 group"
                    >
                      <Heart 
                        size={24} 
                        className={`transition-all duration-300 transform group-active:scale-75 ${post.isLiked ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-300 group-hover:text-red-500'}`} 
                      />
                      <span className="font-medium text-sm text-gray-600 dark:text-gray-300">{post.likes}</span>
                    </button>

                    <button className="flex items-center gap-2 group">
                      <MessageCircle size={24} className="text-gray-600 dark:text-gray-300 group-hover:text-blue-500 transition-colors" />
                      <span className="font-medium text-sm text-gray-600 dark:text-gray-300">{post.comments.length}</span>
                    </button>

                    <button 
                      onClick={() => setShareModalOpen(post.id)}
                      className="flex items-center gap-2 group"
                    >
                      <Share2 size={24} className="text-gray-600 dark:text-gray-300 group-hover:text-teal-500 transition-colors" />
                      <span className="font-medium text-sm text-gray-600 dark:text-gray-300">{post.shares}</span>
                    </button>
                  </div>
                  
                  <button>
                    <Bookmark size={24} className="text-gray-600 dark:text-gray-300 hover:text-yellow-500 transition-colors" />
                  </button>
               </div>

               {/* Comments Preview */}
               {post.comments.length > 0 && (
                 <div className="space-y-3 pt-4 border-t border-gray-100 dark:border-white/5">
                   {post.comments.map(comment => (
                     <div key={comment.id} className="flex gap-3 text-sm">
                        <span className="font-bold text-gray-900 dark:text-white">{comment.username}</span>
                        <span className="text-gray-600 dark:text-gray-300">{comment.content}</span>
                     </div>
                   ))}
                 </div>
               )}
             </div>
          </Card>
        ))}
      </div>

      {/* Share Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShareModalOpen(null)}></div>
          <div className="relative glass-panel w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-slide-up bg-white/90 dark:bg-gray-900/90">
             <h3 className="text-lg font-bold mb-4 text-center">Share this post</h3>
             <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleShare('chat')}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors"
                >
                   <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
                      <Send size={24} className="-ml-1 mt-1" />
                   </div>
                   <span className="text-sm font-medium">Send to Chat</span>
                </button>
                <button 
                  onClick={() => handleShare('profile')}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                >
                   <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Share2 size={24} />
                   </div>
                   <span className="text-sm font-medium">Repost to Feed</span>
                </button>
             </div>
             <button onClick={() => setShareModalOpen(null)} className="mt-6 w-full py-3 rounded-xl font-medium text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors">
               Cancel
             </button>
          </div>
        </div>
      )}
    </div>
  );
};