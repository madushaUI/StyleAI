import { ReactNode } from 'react';

interface PhoneFrameProps {
  children: ReactNode;
  screenName: string;
  screenNumber: number;
}

export const PhoneFrame = ({ children, screenName, screenNumber }: PhoneFrameProps) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Screen Label */}
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold">
          {screenNumber}
        </span>
        <h3 className="text-lg font-semibold text-foreground">{screenName}</h3>
      </div>
      
      {/* Phone Frame */}
      <div className="phone-frame border-[8px] border-foreground/90">
        {/* Status Bar */}
        <div className="h-11 bg-card flex items-center justify-between px-6 border-b border-border">
          <span className="text-xs font-medium text-muted-foreground">9:41</span>
          <div className="absolute left-1/2 -translate-x-1/2 w-24 h-6 bg-foreground rounded-full" />
          <div className="flex items-center gap-1">
            <div className="w-4 h-2 bg-muted-foreground/60 rounded-sm" />
            <div className="w-4 h-2 bg-muted-foreground/60 rounded-sm" />
            <div className="w-6 h-3 bg-muted-foreground/60 rounded-sm" />
          </div>
        </div>
        
        {/* Screen Content */}
        <div className="h-[756px] overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};
