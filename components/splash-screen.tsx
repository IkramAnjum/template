'use client';
import { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling during splash screen
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = 'unset';
    }, 2500);
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!isLoading) return null;


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0">
        {/* Multiple animated orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/20 rounded-full blur-3xl animate-ping" style={{ animationDuration: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '3s' }} />
        
        {/* Floating particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-white/60 rounded-full animate-ping" />
        <div className="absolute top-40 right-32 w-3 h-3 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '500ms' }} />
        <div className="absolute bottom-32 left-40 w-2 h-2 bg-white/50 rounded-full animate-ping" style={{ animationDelay: '700ms' }} />
        <div className="absolute bottom-20 right-20 w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>

      <div className="relative">
        {/* Large glowing circles */}
        <div className="absolute inset-0 -m-20">
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/20 rounded-full animate-ping blur-xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/15 rounded-full animate-pulse blur-2xl" style={{ animationDuration: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-white/10 rounded-full animate-ping blur-3xl" style={{ animationDuration: '3s' }} />
        </div>
        
        {/* Main content container with glass effect */}
        <div className="relative z-10  rounded-3xl p-12 border border-white/20 shadow-2xl animate-in fade-in zoom-in duration-700">
          {/* Logo/Name */}
          <h1 className="text-6xl md:text-7xl font-bold text-white drop-shadow-2xl mb-4 animate-in slide-in-from-bottom-8 duration-1000">
            Ikram Anjum
          </h1>
          
          {/* Subtitle */}
          <p className="text-white/80 text-lg font-medium tracking-wide animate-in fade-in duration-1000 delay-300">
            Full Stack Developer
          </p>
          
          {/* Loading bar */}
          <div className="mt-8 w-64 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full animate-[loading_2s_ease-in-out_infinite]" />
          </div>
          
          {/* Loading dots */}
          <div className="flex justify-center gap-2 mt-6">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce shadow-lg" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 bg-white rounded-full animate-bounce shadow-lg" style={{ animationDelay: '150ms' }} />
            <div className="w-3 h-3 bg-white rounded-full animate-bounce shadow-lg" style={{ animationDelay: '300ms' }} />
          </div>
        </div>

        {/* Rotating rings */}
        <div className="absolute inset-0 -m-16">
          <div className="absolute inset-0 rounded-full border-4 border-white/30 border-t-white animate-spin" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-4 rounded-full border-2 border-white/20 border-b-white animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
        </div>

        {/* Corner accents */}
        <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-white/40 animate-pulse" />
        <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-white/40 animate-pulse" style={{ animationDelay: '500ms' }} />
        <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-white/40 animate-pulse" style={{ animationDelay: '1000ms' }} />
        <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-white/40 animate-pulse" style={{ animationDelay: '1500ms' }} />
      </div>
    </div>
  );
}