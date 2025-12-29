import { Heart, Share2, Sparkles, ChevronRight, ArrowLeft, Filter } from 'lucide-react';
import { BottomNav, WireCard, PlaceholderImage, AIBadge, WireButton, HeaderBar, StyleCard } from '../WireframeElements';

export const HairstyleResultsScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    <HeaderBar title="Hairstyle Recommendations" showBack />
    
    {/* Analysis Summary */}
    <div className="px-5 py-4 bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
          <div className="w-10 h-12 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">Your Analysis</span>
            <AIBadge />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Oval Face</span>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Warm Tone</span>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Thick Hair</span>
          </div>
        </div>
      </div>
    </div>
    
    {/* Filter Tabs */}
    <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
      {['All', 'Short', 'Medium', 'Long', 'Trendy'].map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
            i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {tab}
        </div>
      ))}
    </div>
    
    {/* Results Grid */}
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">12 styles found</span>
        <Filter size={18} className="text-muted-foreground" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {['Modern Fade', 'Textured Crop', 'Side Part', 'Buzz Cut', 'Slick Back', 'French Crop'].map((style, i) => (
          <StyleCard key={style} label={style} match={95 - i * 5} />
        ))}
      </div>
    </div>
    
    <BottomNav active="hair" />
  </div>
);

export const BeardResultsScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    <HeaderBar title="Beard Recommendations" showBack />
    
    {/* Analysis Summary */}
    <div className="px-5 py-4 bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
          <div className="w-10 h-12 rounded-full bg-muted-foreground/30" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">Beard Analysis</span>
            <AIBadge />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Square Jaw</span>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Dense Growth</span>
          </div>
        </div>
      </div>
    </div>
    
    {/* Filter Tabs */}
    <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
      {['All', 'Stubble', 'Short', 'Full', 'Shaped'].map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
            i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {tab}
        </div>
      ))}
    </div>
    
    {/* Results Grid */}
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">8 styles found</span>
        <Filter size={18} className="text-muted-foreground" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {['Designer Stubble', 'Short Boxed', 'Goatee', 'Full Beard', 'Circle Beard', 'Van Dyke'].map((style, i) => (
          <StyleCard key={style} label={style} match={92 - i * 4} />
        ))}
      </div>
    </div>
    
    <BottomNav active="hair" />
  </div>
);

export const ClothingResultsScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    <HeaderBar title="Clothing Recommendations" showBack />
    
    {/* Body Analysis Summary */}
    <div className="px-5 py-4 bg-card border-b border-border">
      <div className="flex items-center gap-4">
        <div className="w-14 h-20 rounded-xl bg-muted flex items-center justify-center">
          <div className="w-8 h-14 rounded-lg bg-muted-foreground/30" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">Body Analysis</span>
            <AIBadge />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Athletic Build</span>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Medium Height</span>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">Warm Undertone</span>
          </div>
        </div>
      </div>
    </div>
    
    {/* Category Tabs */}
    <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
      {['Outfits', 'Tops', 'Bottoms', 'Shoes', 'Accessories'].map((tab, i) => (
        <div
          key={tab}
          className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
            i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
          }`}
        >
          {tab}
        </div>
      ))}
    </div>
    
    {/* Results Grid */}
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">24 items found</span>
        <Filter size={18} className="text-muted-foreground" />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {['Casual Friday', 'Smart Casual', 'Weekend Vibes', 'Office Ready', 'Date Night', 'Street Style'].map((style, i) => (
          <StyleCard key={style} label={style} match={94 - i * 3} />
        ))}
      </div>
    </div>
    
    <BottomNav active="clothes" />
  </div>
);
