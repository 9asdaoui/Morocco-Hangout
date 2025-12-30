import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Button, Input, Card } from './ui/Common';
import { Edit2, Save, X, Plus, MapPin, Link as LinkIcon, Calendar } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { showToast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(user?.bio || '');
  const [newInterest, setNewInterest] = useState('');
  const [interests, setInterests] = useState<string[]>(user?.interests || []);

  if (!user) return null;

  const handleSave = () => {
    updateUser({ bio, interests });
    setIsEditing(false);
    showToast("Profile updated successfully", "success");
  };

  const addInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest('');
    }
  };

  const removeInterest = (tag: string) => {
    setInterests(interests.filter(i => i !== tag));
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar animate-fade-in p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Cover Image */}
        <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl mb-20 group">
           <img 
             src="https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1000&q=80" 
             alt="Cover" 
             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           
           <div className="absolute top-4 right-4">
              {!isEditing ? (
                <Button variant="secondary" onClick={() => setIsEditing(true)} className="!px-4 !py-2 bg-white/20 backdrop-blur-md text-white border-none hover:bg-white/30">
                  <Edit2 size={16} className="mr-2" /> Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={() => setIsEditing(false)} className="bg-red-500/20 text-red-200 hover:bg-red-500/40">
                    <X size={18} />
                  </Button>
                  <Button variant="primary" onClick={handleSave} className="shadow-lg shadow-teal-500/30">
                    <Save size={18} />
                  </Button>
                </div>
              )}
           </div>

           {/* Avatar Overlay */}
           <div className="absolute -bottom-16 left-8 md:left-12">
              <div className="relative group/avatar cursor-pointer">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                   <img src={user.avatarUrl} alt={user.username} className="w-full h-full object-cover" />
                </div>
                {isEditing && (
                  <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center text-white opacity-0 group-hover/avatar:opacity-100 transition-opacity backdrop-blur-sm m-1">
                    <span className="text-sm font-bold">Change</span>
                  </div>
                )}
                <div className="absolute bottom-4 right-2 w-5 h-5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
              </div>
           </div>
        </div>

        <div className="mt-4 px-4">
           <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="ml-0 md:ml-48">
                 <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-1">@{user.username}</h1>
                 <p className="text-gray-500 dark:text-gray-400 font-medium mb-4">{user.email}</p>
                 
                 <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6">
                    <span className="flex items-center gap-1"><MapPin size={16} /> Casablanca, Morocco</span>
                    <span className="flex items-center gap-1"><LinkIcon size={16} /> morocco-hangout.com</span>
                    <span className="flex items-center gap-1"><Calendar size={16} /> Joined March 2024</span>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {/* Left Col: Bio & Interests */}
              <div className="md:col-span-2 space-y-6">
                 <Card>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                       <span className="w-1 h-6 bg-teal-500 rounded-full"></span>
                       About Me
                    </h3>
                    {isEditing ? (
                      <textarea
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/20 focus:ring-2 focus:ring-teal-500 outline-none transition-all dark:text-white"
                        rows={4}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                        {user.bio || "No bio yet. Click edit to add one!"}
                      </p>
                    )}
                 </Card>

                 <Card>
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                       <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                       Passions & Interests
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {interests.map(tag => (
                        <span key={tag} className="px-4 py-2 rounded-xl bg-gradient-to-r from-gray-100 to-gray-50 dark:from-white/10 dark:to-white/5 border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-200 font-medium flex items-center gap-2 shadow-sm hover:scale-105 transition-transform cursor-default">
                          {tag}
                          {isEditing && (
                            <button onClick={() => removeInterest(tag)} className="bg-gray-200 dark:bg-white/20 rounded-full p-0.5 hover:bg-red-500 hover:text-white transition-colors">
                              <X size={12} />
                            </button>
                          )}
                        </span>
                      ))}
                      {isEditing && (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={newInterest}
                            onChange={(e) => setNewInterest(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && addInterest()}
                            placeholder="Add..."
                            className="w-24 px-3 py-2 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-sm focus:outline-none focus:border-teal-500"
                          />
                          <button onClick={addInterest} className="text-white bg-teal-500 hover:bg-teal-600 rounded-xl p-2 shadow-lg shadow-teal-500/30">
                            <Plus size={18} />
                          </button>
                        </div>
                      )}
                    </div>
                 </Card>
              </div>

              {/* Right Col: Stats/Photos */}
              <div className="space-y-6">
                 <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none">
                    <h3 className="font-bold mb-1 opacity-90">Profile Strength</h3>
                    <div className="flex items-end gap-2 mb-2">
                       <span className="text-4xl font-bold">85%</span>
                       <span className="text-sm opacity-75 mb-1.5">Intermediate</span>
                    </div>
                    <div className="w-full bg-black/20 rounded-full h-2 mb-4">
                       <div className="bg-white h-2 rounded-full w-[85%]"></div>
                    </div>
                    <p className="text-sm opacity-80">Add more interests to reach 100%</p>
                 </Card>

                 <Card>
                    <h3 className="font-bold mb-4">Photos</h3>
                    <div className="grid grid-cols-2 gap-2">
                       <div className="aspect-square rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse"></div>
                       <div className="aspect-square rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse"></div>
                       <div className="aspect-square rounded-xl bg-gray-100 dark:bg-white/5 animate-pulse"></div>
                       <div className="aspect-square rounded-xl bg-gray-100 dark:bg-white/5 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
                          <Plus size={24} />
                       </div>
                    </div>
                 </Card>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};