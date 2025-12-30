import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { Button, Input, Card } from './ui/Common';
import { AppView } from '../types';

interface LoginProps {
  onNavigate: (view: AppView) => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigate }) => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please fill in all fields", "error");
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      showToast("Welcome back!", "success");
    } catch (error) {
      showToast("Invalid credentials. Try fail@test.com", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative">
      {/* Container */}
      <Card className="w-full max-w-md backdrop-blur-2xl border-white/40 dark:border-white/10 shadow-2xl animate-slide-up">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-teal-500/40">
            M
          </div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400">
            Morocco Hangout
          </h1>
          <p className="text-gray-500 dark:text-gray-300 mt-2 font-medium">Join the vibe. Connect instantly.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Email" 
            type="email" 
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <div className="flex items-center justify-between text-sm">
             <label className="flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-400">
               <input type="checkbox" className="rounded border-gray-300 text-teal-600 focus:ring-teal-500" />
               Remember me
             </label>
             <button type="button" className="text-teal-600 dark:text-teal-400 font-medium hover:underline">
               Forgot password?
             </button>
          </div>

          <Button type="submit" className="w-full py-3.5 text-lg shadow-teal-500/25" isLoading={loading}>
            Sign In
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            New here?{' '}
            <button 
              onClick={() => onNavigate(AppView.REGISTER)}
              className="text-teal-600 dark:text-teal-400 font-bold hover:underline transition-all"
            >
              Create an account
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};