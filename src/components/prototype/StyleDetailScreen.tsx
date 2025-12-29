import { Heart, Share2, Bookmark, Star, Sparkles, Play, ArrowLeft } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { stylingTips, hairstyles } from '@/data/mockData';
import { toast } from '@/hooks/use-toast';

export const StyleDetailScreen = () => {
  const { goBack, navigateTo, selectedStyle, toggleSaveStyle, isStyleSaved } = useApp();
  
  const style = selectedStyle || { id: 'h1', name: 'Modern Fade', category: 'hairstyle', match: 95 };
  const saved = isStyleSaved(style.id);

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-5 py-4">
        <button onClick={goBack} className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-2">
          <button 
            className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
            onClick={() => toggleSaveStyle(style)}
          >
            <Heart size={18} className={saved ? 'text-accent fill-accent' : ''} />
          </button>
          <button 
            className="w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
            onClick={() => toast({ title: 'Share link copied!' })}
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {/* Hero Image */}
        <div className="relative aspect-[4/5] bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
          <span className="text-8xl">
            {style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}
          </span>
          
          <button 
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-semibold text-sm shadow-lg"
            onClick={() => navigateTo('virtual-tryon')}
          >
            <Play size={16} /> Try On
          </button>
        </div>
        
        {/* Details */}
        <div className="px-5 py-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold mb-1">{style.name}</h1>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-accent fill-accent" />
                  <span className="text-sm font-medium">4.8</span>
                </div>
                <span className="text-sm text-muted-foreground">• 2.5k saves</span>
              </div>
            </div>
            <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
          </div>
          
          {/* Match Score */}
          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                <Sparkles size={24} className="text-accent" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-lg text-accent">{style.match}% Match</div>
                <p className="text-sm text-muted-foreground">Perfect for your features</p>
              </div>
            </div>
          </div>
          
          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">About This Style</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This style is perfectly suited for your face shape and features. 
              It creates a balanced, modern look that's easy to maintain 
              and works well for both casual and professional settings.
            </p>
          </div>
          
          {/* Styling Tips */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Styling Tips</h3>
            <div className="space-y-3">
              {stylingTips.map((tip, i) => (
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
              <button className="text-xs text-accent font-medium">See all</button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5">
              {hairstyles.slice(1, 4).map((s) => (
                <div key={s.id} className="flex-shrink-0 w-28">
                  <div className="aspect-square rounded-xl mb-2 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                    <span className="text-2xl">💇</span>
                  </div>
                  <span className="text-xs font-medium">{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Actions */}
      <div className="px-5 py-4 bg-card border-t border-border flex gap-3">
        <button 
          className="w-12 h-12 rounded-xl border border-border flex items-center justify-center"
          onClick={() => toggleSaveStyle(style)}
        >
          <Bookmark size={20} className={saved ? 'text-accent fill-accent' : 'text-muted-foreground'} />
        </button>
        <Button className="flex-1 h-12" onClick={() => navigateTo('virtual-tryon')}>
          <Sparkles size={18} className="mr-2" /> Virtual Try-On
        </Button>
      </div>
    </div>
  );
};
