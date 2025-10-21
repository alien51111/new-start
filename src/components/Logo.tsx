'use client';

import { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animated?: boolean;
  className?: string;
}

export default function Logo({ size = 'md', animated = true, className = '' }: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl'
  };

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`
        ${sizeClasses[size]}
        font-bold
        bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400
        bg-clip-text text-transparent
        ${animated ? 'animate-pulse' : ''}
        ${isHovered ? 'from-pink-400 via-purple-400 to-blue-400' : ''}
        transition-all duration-500
        cursor-pointer
        relative
      `}>
        COSMIC STORE

        {/* Cosmic particles effect */}
        {animated && (
          <div className="absolute -top-1 -right-1">
            <div className={`
              w-2 h-2 bg-purple-400 rounded-full
              ${isHovered ? 'animate-ping' : 'animate-pulse'}
              opacity-60
            `}></div>
          </div>
        )}

        {/* Orbital ring effect on hover */}
        {isHovered && (
          <div className="absolute inset-0 rounded-full border-2 border-purple-400/30 animate-spin"
               style={{ animationDuration: '3s' }}>
          </div>
        )}
      </div>

      {/* Subtle glow effect */}
      <div className={`
        absolute inset-0
        bg-gradient-to-r from-purple-400/20 via-blue-400/20 to-purple-400/20
        blur-sm -z-10
        ${isHovered ? 'opacity-100' : 'opacity-0'}
        transition-opacity duration-500
      `}></div>
    </div>
  );
}
