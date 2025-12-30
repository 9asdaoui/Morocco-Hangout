import React, { ButtonHTMLAttributes, InputHTMLAttributes } from 'react';

// --- Button ---
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', size = 'md', isLoading, className = '', disabled, ...props 
}) => {
  const baseStyle = "relative overflow-hidden rounded-xl font-medium transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg";
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-6 py-2.5",
    lg: "px-8 py-3.5 text-lg"
  };

  const variants = {
    primary: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white border border-transparent hover:from-teal-400 hover:to-emerald-400 focus:ring-teal-500",
    secondary: "glass-panel text-gray-800 dark:text-white hover:bg-white/40 dark:hover:bg-white/10 border-white/20",
    danger: "bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-400 hover:to-pink-500 focus:ring-red-500",
    ghost: "bg-transparent shadow-none hover:bg-white/20 dark:hover:bg-white/5 text-gray-700 dark:text-gray-300",
  };

  return (
    <button 
      className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${className}`} 
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

// --- Input ---
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full group">
      {label && <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 ml-1">{label}</label>}
      <div className="relative">
        <input
          className={`w-full px-5 py-3 rounded-xl border bg-white/50 dark:bg-black/20 backdrop-blur-sm dark:text-white 
            transition-all duration-300 outline-none
            placeholder-gray-400 dark:placeholder-gray-500
            ${error 
              ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
              : 'border-gray-200 dark:border-white/10 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 group-hover:border-teal-400/50'}
            ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 ml-1 text-xs text-red-500 font-medium animate-slide-up">{error}</p>}
    </div>
  );
};

// --- Avatar ---
export const Avatar: React.FC<{ src?: string; alt: string; size?: 'sm' | 'md' | 'lg' | 'xl' }> = ({ src, alt, size = 'md' }) => {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-16 h-16 text-base",
    xl: "w-24 h-24 text-xl"
  };

  return (
    <div className={`${sizeClasses[size]} rounded-2xl overflow-hidden bg-gradient-to-br from-teal-100 to-purple-100 flex-shrink-0 border-2 border-white/50 dark:border-white/10 shadow-lg relative`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-teal-700 font-bold uppercase">
          {alt.slice(0, 2)}
        </div>
      )}
    </div>
  );
};

// --- Card (Glass Panel) ---
export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className={`glass-panel rounded-2xl p-6 shadow-xl ${className}`}>
      {children}
    </div>
  );
};