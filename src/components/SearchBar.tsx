'use client';

import { useState, useEffect } from 'react';

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  variant?: 'cosmic' | 'clean' | 'minimal' | 'hero';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showIcon?: boolean;
  debounceMs?: number;
}

export default function SearchBar({
  placeholder = "Search...",
  onSearch,
  variant = 'cosmic',
  size = 'md',
  className = '',
  showIcon = true,
  debounceMs = 300
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  // Call onSearch when debounced query changes
  useEffect(() => {
    if (onSearch && debouncedQuery !== undefined) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  const sizeClasses = {
    sm: {
      container: 'h-10',
      input: 'text-sm px-3',
      icon: 'w-4 h-4'
    },
    md: {
      container: 'h-12',
      input: 'text-base px-4',
      icon: 'w-5 h-5'
    },
    lg: {
      container: 'h-14',
      input: 'text-lg px-5',
      icon: 'w-6 h-6'
    }
  };

  const variantStyles = {
    cosmic: {
      container: 'backdrop-blur-md bg-white/10 border border-purple-500/30 hover:border-purple-400/50 focus-within:border-purple-400/70',
      input: 'bg-transparent text-white placeholder-purple-200/70 focus:outline-none',
      icon: 'text-purple-300'
    },
    clean: {
      container: 'bg-white border border-gray-300 hover:border-indigo-400 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500',
      input: 'bg-white text-gray-900 placeholder-gray-500 focus:outline-none',
      icon: 'text-gray-400'
    },
    minimal: {
      container: 'bg-transparent border-b-2 border-purple-400/50 hover:border-purple-400 focus-within:border-purple-400',
      input: 'bg-transparent text-white placeholder-gray-400 focus:outline-none',
      icon: 'text-purple-300'
    },
    hero: {
      container: 'backdrop-blur-lg bg-white/20 border-2 border-purple-400/40 hover:border-purple-300/60 focus-within:border-purple-300/80 shadow-lg shadow-purple-500/20',
      input: 'bg-transparent text-white placeholder-purple-100/80 focus:outline-none font-medium',
      icon: 'text-purple-200'
    }
  };

  const currentVariant = variantStyles[variant];
  const currentSize = sizeClasses[size];

  return (
    <div className={`relative ${currentSize.container} ${currentVariant.container} rounded-full transition-all duration-300 ${className}`}>
      {showIcon && (
        <div className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${currentVariant.icon}`}>
          <svg className={currentSize.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      )}

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className={`
          ${currentSize.input}
          ${showIcon ? 'pl-12' : 'pl-4'}
          ${currentVariant.input}
          w-full h-full rounded-full
          transition-all duration-300
          focus:ring-0
        `}
      />

      {/* Animated border glow effect for cosmic variant */}
      {variant === 'cosmic' && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400/20 via-blue-400/20 to-purple-400/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}

      {/* Pulsing effect for hero variant */}
      {variant === 'hero' && (
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400/10 to-blue-400/10 animate-pulse pointer-events-none" />
      )}
    </div>
  );
}
