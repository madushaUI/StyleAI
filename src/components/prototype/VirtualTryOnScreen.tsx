import { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Heart, Share2, Download, RotateCcw, ArrowLeft } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { hairstyles } from '@/data/mockData';

export const VirtualTryOnScreen = () => {
  const { goBack, selectedStyle, toggleSaveStyle, isStyleSaved } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const style = selectedStyle || hairstyles[0];
  const saved = isStyleSaved(style.id);

  const handlePrev = () => setCurrentIndex(prev => Math.max(0, prev - 1));
  const handleNext = () => setCurrentIndex(prev => Math.min(4, prev + 1));

  return (
    <div className="h-full bg-card flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-4 bg-card border-b border-border">
        <button onClick={goBack} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Virtual Try-On</h1>
      </div>
      
      {/* Main Preview */}
      <div className="flex-1 relative bg-gradient-to-b from-muted/30 to-muted/10">
        {/* User Photo with Style Applied */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-80 rounded-2xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative overflow-hidden">
            <span className="text-8xl">
              {style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}
            </span>
            
            {/* AI Processing indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur px-3 py-1.5 rounded-full">
              <Sparkles size={14} className="text-accent" />
              <span className="text-xs font-medium">AI Enhanced</span>
            </div>
          </div>
        </div>
        
        {/* Navigation Arrows */}
        <button 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-lg disabled:opacity-50"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card/80 backdrop-blur flex items-center justify-center shadow-lg disabled:opacity-50"
          onClick={handleNext}
          disabled={currentIndex === 4}
        >
          <ChevronRight size={20} />
        </button>
        
        {/* Action Buttons */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button 
            className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center"
            onClick={() => setCurrentIndex(0)}
          >
            <RotateCcw size={20} className="text-muted-foreground" />
          </button>
          <button 
            className="w-14 h-14 rounded-full bg-accent shadow-lg flex items-center justify-center"
            onClick={() => { toggleSaveStyle(style); toast({ title: saved ? 'Removed from saved' : 'Saved!' }); }}
          >
            <Heart size={24} className={`text-accent-foreground ${saved ? 'fill-accent-foreground' : ''}`} />
          </button>
          <button 
            className="w-12 h-12 rounded-full bg-card shadow-lg flex items-center justify-center"
            onClick={() => toast({ title: 'Share link copied!' })}
          >
            <Share2 size={20} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      
      {/* Style Details Panel */}
      <div className="bg-card border-t border-border px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold">{style.name}</h3>
              <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
            </div>
            <p className="text-sm text-muted-foreground">{style.match}% match for your features</p>
          </div>
          <button 
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            onClick={() => toast({ title: 'Image saved to gallery!' })}
          >
            <Download size={18} className="text-muted-foreground" />
          </button>
        </div>
        
        {/* Style Variations */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <button
              key={i}
              className={`w-16 h-16 rounded-xl flex-shrink-0 flex items-center justify-center transition-all ${
                i === currentIndex ? 'border-2 border-accent bg-accent/10' : 'bg-muted'
              }`}
              onClick={() => setCurrentIndex(i)}
            >
              <span className="text-xl">
                {style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}
              </span>
            </button>
          ))}
        </div>
        
        <Button className="w-full mt-4 h-12" onClick={() => toast({ title: 'Style applied to your profile!' })}>
          <Sparkles size={18} className="mr-2" /> Apply This Style
        </Button>
      </div>
    </div>
  );
};
