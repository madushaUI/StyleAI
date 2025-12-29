import { Sparkles, ChevronLeft, ChevronRight, Heart, Share2, Download, RotateCcw } from 'lucide-react';
import { WireButton, HeaderBar, AIBadge, PlaceholderImage } from '../WireframeElements';

export const VirtualTryOnScreen = () => (
  <div className="h-full bg-card flex flex-col">
    <HeaderBar title="Virtual Try-On" showBack />
    
    {/* Main Preview */}
    <div className="flex-1 relative bg-muted/30">
      {/* User Photo with Style Applied */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-80 rounded-2xl bg-muted flex items-center justify-center relative overflow-hidden">
          <div className="w-32 h-40 rounded-full bg-muted-foreground/30" />
          
          {/* AI Processing indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur px-3 py-1.5 rounded-full">
            <Sparkles size={14} className="text-accent" />
            <span className="text-xs font-medium">AI Enhanced</span>
          </div>
        </div>
      </div>
      
      {/* Navigation Arrows */}
      <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-lg">
        <ChevronLeft size={20} />
      </button>
      <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-lg">
        <ChevronRight size={20} />
      </button>
      
      {/* Action Buttons */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <button className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center">
          <RotateCcw size={20} className="text-muted-foreground" />
        </button>
        <button className="w-14 h-14 rounded-full bg-accent shadow-lg flex items-center justify-center">
          <Heart size={24} className="text-accent-foreground" />
        </button>
        <button className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center">
          <Share2 size={20} className="text-muted-foreground" />
        </button>
      </div>
    </div>
    
    {/* Style Details Panel */}
    <div className="bg-card border-t border-border px-5 py-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold">Modern Fade</h3>
            <AIBadge />
          </div>
          <p className="text-sm text-muted-foreground">95% match for your face shape</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Download size={18} className="text-muted-foreground" />
        </button>
      </div>
      
      {/* Style Variations */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`w-16 h-16 rounded-xl flex-shrink-0 ${
              i === 0 ? 'border-2 border-accent' : 'bg-muted'
            }`}
          />
        ))}
      </div>
      
      <WireButton variant="primary" className="mt-4">
        <Sparkles size={18} /> Apply This Style
      </WireButton>
    </div>
  </div>
);
