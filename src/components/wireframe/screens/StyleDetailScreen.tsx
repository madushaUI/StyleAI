import { Heart, Share2, Bookmark, Star, ChevronRight, Sparkles, Play } from 'lucide-react';
import { WireButton, HeaderBar, AIBadge, PlaceholderImage, WireCard, TextBlock } from '../WireframeElements';

export const StyleDetailScreen = () => (
  <div className="h-full bg-background flex flex-col">
    <HeaderBar showBack />
    
    <div className="flex-1 overflow-y-auto">
      {/* Hero Image */}
      <div className="relative aspect-[4/5] bg-muted">
        <PlaceholderImage className="h-full w-full" />
        
        {/* Overlay Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
            <Heart size={18} />
          </button>
          <button className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
            <Share2 size={18} />
          </button>
        </div>
        
        {/* Try On Button */}
        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold text-sm shadow-lg">
          <Play size={16} /> Try On
        </button>
      </div>
      
      {/* Details */}
      <div className="px-5 py-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl font-bold">Modern Fade Haircut</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star size={14} className="text-accent fill-accent" />
                <span className="text-sm font-medium">4.8</span>
              </div>
              <span className="text-sm text-muted-foreground">• 2.5k saves</span>
            </div>
          </div>
          <AIBadge />
        </div>
        
        {/* Match Score */}
        <WireCard className="bg-accent/10 border-accent/20 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
              <Sparkles size={24} className="text-accent" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-lg text-accent">95% Match</div>
              <p className="text-sm text-muted-foreground">Perfect for oval face shapes</p>
            </div>
          </div>
        </WireCard>
        
        {/* Description */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">About This Style</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The modern fade is a versatile haircut that works well with oval face shapes. 
            It features gradual tapering on the sides with more length on top, creating 
            a clean and contemporary look.
          </p>
        </div>
        
        {/* Styling Tips */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Styling Tips</h3>
          <div className="space-y-3">
            {['Use a matte pomade for texture', 'Ask barber for a medium fade', 'Works with most face shapes'].map((tip, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent">
                  {i + 1}
                </div>
                <span className="text-sm text-muted-foreground">{tip}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Similar Styles */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">Similar Styles</h3>
            <span className="text-xs text-accent font-medium">See all</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
            {['Textured Crop', 'Undercut', 'Buzz Fade'].map((style) => (
              <div key={style} className="flex-shrink-0 w-28">
                <PlaceholderImage className="aspect-square rounded-xl mb-2" />
                <span className="text-xs font-medium">{style}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    
    {/* Bottom Actions */}
    <div className="px-5 py-4 bg-card border-t border-border flex gap-3">
      <button className="w-12 h-12 rounded-xl border border-border flex items-center justify-center">
        <Bookmark size={20} className="text-muted-foreground" />
      </button>
      <WireButton variant="primary" className="flex-1">
        <Sparkles size={18} /> Virtual Try-On
      </WireButton>
    </div>
  </div>
);
