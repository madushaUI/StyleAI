import { Scissors, Shirt, Camera, Sparkles, ChevronRight, Bell, Search } from 'lucide-react';
import { BottomNav, WireCard, PlaceholderImage, AIBadge, TextLine } from '../WireframeElements';

export const HomeScreen = () => (
  <div className="h-full bg-background flex flex-col relative">
    {/* Header */}
    <div className="px-5 py-4 bg-card border-b border-border">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Good morning,</p>
          <h1 className="text-lg font-bold">Alex</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <Search size={18} className="text-muted-foreground" />
          </div>
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative">
            <Bell size={18} className="text-muted-foreground" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </div>
    
    {/* Content */}
    <div className="flex-1 overflow-y-auto pb-24 px-5 pt-5">
      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <WireCard className="flex flex-col items-center py-6 gap-3">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
            <Scissors size={24} className="text-accent" />
          </div>
          <div className="text-center">
            <div className="font-semibold text-sm">Hair & Beard</div>
            <div className="text-xs text-muted-foreground">Analyze your face</div>
          </div>
        </WireCard>
        
        <WireCard className="flex flex-col items-center py-6 gap-3">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
            <Shirt size={24} className="text-accent" />
          </div>
          <div className="text-center">
            <div className="font-semibold text-sm">Clothing</div>
            <div className="text-xs text-muted-foreground">Find your style</div>
          </div>
        </WireCard>
      </div>
      
      {/* AI Suggestion Banner */}
      <WireCard className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
            <Sparkles size={22} className="text-accent" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">Today's Style Tip</span>
              <AIBadge />
            </div>
            <p className="text-xs text-muted-foreground">Based on weather and your preferences</p>
          </div>
          <ChevronRight size={18} className="text-muted-foreground" />
        </div>
      </WireCard>
      
      {/* Recent Styles */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold">Recent Recommendations</h2>
        <span className="text-xs text-accent font-medium">See all</span>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5">
        {['Fade Haircut', 'Short Beard', 'Casual Look'].map((item, i) => (
          <div key={i} className="flex-shrink-0 w-32">
            <PlaceholderImage className="aspect-square rounded-xl mb-2" />
            <div className="text-sm font-medium truncate">{item}</div>
            <div className="text-xs text-muted-foreground">3 days ago</div>
          </div>
        ))}
      </div>
      
      {/* Trending Section */}
      <div className="flex items-center justify-between mb-4 mt-4">
        <h2 className="font-bold">Trending Now</h2>
        <span className="text-xs text-accent font-medium">See all</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <PlaceholderImage className="aspect-[3/4] rounded-xl mb-2" />
          <div className="text-sm font-medium">Modern Quiff</div>
          <div className="text-xs text-muted-foreground">12.5k saves</div>
        </div>
        <div>
          <PlaceholderImage className="aspect-[3/4] rounded-xl mb-2" />
          <div className="text-sm font-medium">Stubble Beard</div>
          <div className="text-xs text-muted-foreground">8.2k saves</div>
        </div>
      </div>
    </div>
    
    <BottomNav active="home" />
  </div>
);
