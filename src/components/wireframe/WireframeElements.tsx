import { ReactNode } from 'react';
import { Camera, Upload, User, Heart, Settings, Home, Scissors, Shirt, ChevronRight, Check, X, ArrowLeft, Search, Bell, Menu } from 'lucide-react';

// Placeholder Image Box
interface PlaceholderImageProps {
  className?: string;
  icon?: ReactNode;
  label?: string;
}

export const PlaceholderImage = ({ className = "", icon, label }: PlaceholderImageProps) => (
  <div className={`wireframe-box ${className}`}>
    <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
      {icon || <div className="w-12 h-12 rounded-lg bg-muted-foreground/20" />}
      {label && <span className="text-xs">{label}</span>}
    </div>
  </div>
);

// Text Placeholder Lines
export const TextLine = ({ width = "100%", className = "" }: { width?: string; className?: string }) => (
  <div className={`wireframe-text ${className}`} style={{ width }} />
);

export const TextBlock = ({ lines = 3, className = "" }: { lines?: number; className?: string }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <TextLine key={i} width={i === lines - 1 ? "70%" : "100%"} />
    ))}
  </div>
);

// Button Wireframes
export const WireButton = ({ children, variant = "primary", className = "" }: { children: ReactNode; variant?: "primary" | "secondary" | "outline"; className?: string }) => {
  const baseClass = "w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all";
  const variants = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    outline: "border-2 border-border bg-transparent text-foreground"
  };
  return <div className={`${baseClass} ${variants[variant]} ${className}`}>{children}</div>;
};

// Navigation Bar
export const BottomNav = ({ active = "home" }: { active?: "home" | "hair" | "clothes" | "saved" | "profile" }) => {
  const items = [
    { id: "home", icon: Home, label: "Home" },
    { id: "hair", icon: Scissors, label: "Hair" },
    { id: "clothes", icon: Shirt, label: "Clothes" },
    { id: "saved", icon: Heart, label: "Saved" },
    { id: "profile", icon: User, label: "Profile" },
  ];
  
  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-card border-t border-border flex items-start pt-2">
      {items.map((item) => (
        <div
          key={item.id}
          className={`flex-1 flex flex-col items-center gap-1 py-2 ${
            active === item.id ? "text-accent" : "text-muted-foreground"
          }`}
        >
          <item.icon size={22} strokeWidth={active === item.id ? 2.5 : 1.5} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

// Header Bar
export const HeaderBar = ({ title, showBack = false, showMenu = false }: { title?: string; showBack?: boolean; showMenu?: boolean }) => (
  <div className="h-14 px-4 flex items-center justify-between border-b border-border bg-card">
    <div className="w-10">
      {showBack && <ArrowLeft size={22} className="text-foreground" />}
      {showMenu && <Menu size={22} className="text-foreground" />}
    </div>
    {title && <h1 className="font-bold text-base">{title}</h1>}
    <div className="w-10 flex justify-end">
      <Bell size={20} className="text-muted-foreground" />
    </div>
  </div>
);

// Card Component
export const WireCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`bg-card rounded-2xl border border-border p-4 ${className}`}>
    {children}
  </div>
);

// List Item
export const ListItem = ({ icon, title, subtitle, showArrow = true }: { icon: ReactNode; title: string; subtitle?: string; showArrow?: boolean }) => (
  <div className="flex items-center gap-4 py-3 border-b border-border last:border-0">
    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
      {icon}
    </div>
    <div className="flex-1">
      <div className="font-medium text-sm">{title}</div>
      {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
    </div>
    {showArrow && <ChevronRight size={18} className="text-muted-foreground" />}
  </div>
);

// Progress Steps
export const ProgressSteps = ({ current, total }: { current: number; total: number }) => (
  <div className="flex gap-2">
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        className={`h-1.5 rounded-full flex-1 ${
          i < current ? "bg-accent" : "bg-muted"
        }`}
      />
    ))}
  </div>
);

// AI Badge
export const AIBadge = () => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs font-semibold">
    ✨ AI
  </span>
);

// Style Card for Results
export const StyleCard = ({ label, match }: { label: string; match?: number }) => (
  <div className="relative">
    <PlaceholderImage className="aspect-[3/4] rounded-xl" />
    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-foreground/80 to-transparent rounded-b-xl">
      <div className="text-primary-foreground text-sm font-semibold">{label}</div>
      {match && (
        <div className="text-primary-foreground/80 text-xs">{match}% match</div>
      )}
    </div>
  </div>
);

// Upload Area
export const UploadArea = ({ type }: { type: "face" | "body" }) => (
  <div className="wireframe-box aspect-square rounded-3xl border-2 border-dashed border-accent/50 bg-accent/5">
    <div className="flex flex-col items-center gap-4 text-center px-8">
      {type === "face" ? (
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
          <User size={36} className="text-muted-foreground" />
        </div>
      ) : (
        <div className="w-16 h-24 rounded-lg bg-muted flex items-center justify-center">
          <User size={32} className="text-muted-foreground" />
        </div>
      )}
      <div>
        <div className="font-semibold text-sm mb-1">
          {type === "face" ? "Upload Face Photo" : "Upload Body Photo"}
        </div>
        <div className="text-xs text-muted-foreground">
          {type === "face" 
            ? "Clear front-facing photo for best results" 
            : "Full body photo for accurate sizing"
          }
        </div>
      </div>
    </div>
  </div>
);
