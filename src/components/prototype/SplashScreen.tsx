import { useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

export const SplashScreen = () => {
  const { navigateTo } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigateTo('onboarding1');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div className="h-full bg-primary flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-32 h-32 border border-primary-foreground rounded-full animate-pulse"
            style={{
              left: `${(i % 4) * 30}%`,
              top: `${Math.floor(i / 4) * 35}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
      
      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center gap-6 animate-fade-in">
        <div className="w-24 h-24 rounded-3xl bg-primary-foreground/10 backdrop-blur flex items-center justify-center">
          <Sparkles size={48} className="text-primary-foreground" />
        </div>
        
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-foreground tracking-tight">
            Style<span className="text-accent">AI</span>
          </h1>
          <p className="text-primary-foreground/60 text-sm mt-2">Your Personal Style Assistant</p>
        </div>
      </div>
      
      {/* Loading Indicator */}
      <div className="absolute bottom-24 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full bg-primary-foreground/40 animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
};
