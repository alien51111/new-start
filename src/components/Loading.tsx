'use client';

import { useEffect, useState } from 'react';

interface LoadingProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  className?: string;
}

export default function Loading({
  message = 'Loading...',
  size = 'md',
  fullScreen = false,
  className = ''
}: LoadingProps) {
  const [dots, setDots] = useState('');
  const [particlePositions, setParticlePositions] = useState<Array<{
    top: string;
    left: string;
    animationDelay: string;
    animationDuration: string;
  }>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    // Generate random positions only on client side to avoid hydration mismatch
    const positions = [...Array(6)].map((_, i) => ({
      top: `${20 + Math.random() * 60}%`,
      left: `${10 + Math.random() * 80}%`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${2 + Math.random() * 2}s`
    }));
    setParticlePositions(positions);

    return () => clearInterval(interval);
  }, []);

  const sizeClasses = {
    sm: {
      spinner: 'h-8 w-8',
      text: 'text-lg'
    },
    md: {
      spinner: 'h-12 w-12',
      text: 'text-xl'
    },
    lg: {
      spinner: 'h-16 w-16',
      text: 'text-2xl'
    }
  };

  const loadingContent = (
    <div className={`
      flex flex-col items-center justify-center space-y-4
      ${className}
    `}>
      {/* Cosmic spinner */}
      <div className="relative">
        <div className={`
          ${sizeClasses[size].spinner}
          border-4 border-purple-400/20 border-t-purple-400
          rounded-full animate-spin
        `}></div>

        {/* Orbital particles */}
        <div className="absolute inset-0">
          <div className={`
            ${sizeClasses[size].spinner}
            animate-spin
          `} style={{ animationDuration: '2s', animationDirection: 'reverse' }}>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Center cosmic core */}
        <div className="absolute inset-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className={`
            ${size === 'sm' ? 'w-3 h-3' : size === 'md' ? 'w-4 h-4' : 'w-6 h-6'}
            bg-gradient-to-r from-purple-400 to-blue-400
            rounded-full animate-pulse
          `}></div>
        </div>
      </div>

      {/* Loading message with animated dots */}
      <div className={`
        ${sizeClasses[size].text}
        text-white font-medium
        bg-gradient-to-r from-purple-300 to-blue-300
        bg-clip-text text-transparent
      `}>
        {message}{dots}
      </div>

      {/* Cosmic dust particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particlePositions.map((position, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/40 rounded-full animate-pulse"
            style={{
              top: position.top,
              left: position.left,
              animationDelay: position.animationDelay,
              animationDuration: position.animationDuration
            }}
          />
        ))}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-purple-900/20">
        {loadingContent}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-8">
      {loadingContent}
    </div>
  );
}
