import { Sparkles } from 'lucide-react';

export const SplashScreen = () => {
  return (
    <div className="h-full bg-primary flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-32 h-32 border border-primary-foreground rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
      
      {/* Logo */}
      <div className="relative z-10 flex flex-col items-center gap-6">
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
            className="w-2 h-2 rounded-full bg-primary-foreground/40 animate-pulse-soft"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
    </div>
  );
};
