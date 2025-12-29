import { Scissors, Shirt, Sparkles, ChevronRight, Bell, Search, Home, Heart, User } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

const BottomNav = ({ active }: { active: string }) => {
  const { navigateTo } = useApp();
  
  const items = [
    { id: 'home', icon: Home, label: 'Home', screen: 'home' as const },
    { id: 'hair', icon: Scissors, label: 'Hair', screen: 'face-upload' as const },
    { id: 'clothes', icon: Shirt, label: 'Clothes', screen: 'body-upload' as const },
    { id: 'saved', icon: Heart, label: 'Saved', screen: 'saved-styles' as const },
    { id: 'profile', icon: User, label: 'Profile', screen: 'profile' as const },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-card border-t border-border flex items-center justify-around px-4 pb-4">
      {items.map((item) => (
        <button
          key={item.id}
          className="flex flex-col items-center gap-1"
          onClick={() => navigateTo(item.screen)}
        >
          <item.icon
            size={22}
            className={active === item.id ? 'text-accent' : 'text-muted-foreground'}
          />
          <span className={`text-xs ${active === item.id ? 'text-accent font-medium' : 'text-muted-foreground'}`}>
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export const HomeScreen = () => {
  const { navigateTo, user, savedStyles } = useApp();

  return (
    <div className="h-full bg-background flex flex-col relative">
      {/* Header */}
      <div className="px-5 py-4 bg-card border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-muted-foreground">Good morning,</p>
            <h1 className="text-lg font-bold">{user.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              <Search size={18} className="text-muted-foreground" />
            </button>
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative">
              <Bell size={18} className="text-muted-foreground" />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-5">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            className="bg-card rounded-2xl p-5 flex flex-col items-center gap-3 border border-border hover:border-accent transition-colors"
            onClick={() => navigateTo('face-upload')}
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
              <Scissors size={24} className="text-accent" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-sm">Hair & Beard</div>
              <div className="text-xs text-muted-foreground">Analyze your face</div>
            </div>
          </button>
          
          <button
            className="bg-card rounded-2xl p-5 flex flex-col items-center gap-3 border border-border hover:border-accent transition-colors"
            onClick={() => navigateTo('body-upload')}
          >
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
              <Shirt size={24} className="text-accent" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-sm">Clothing</div>
              <div className="text-xs text-muted-foreground">Find your style</div>
            </div>
          </button>
        </div>
        
        {/* AI Suggestion Banner */}
        <button
          className="w-full bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-4 mb-6 text-left"
          onClick={() => navigateTo('style-detail')}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
              <Sparkles size={22} className="text-accent" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-sm">Today's Style Tip</span>
                <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
              </div>
              <p className="text-xs text-muted-foreground">Based on weather and your preferences</p>
            </div>
            <ChevronRight size={18} className="text-muted-foreground" />
          </div>
        </button>
        
        {/* Recent Styles */}
        {savedStyles.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">Your Saved Styles</h2>
              <button className="text-xs text-accent font-medium" onClick={() => navigateTo('saved-styles')}>
                See all
              </button>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-5 px-5">
              {savedStyles.slice(0, 3).map((style) => (
                <div key={style.id} className="flex-shrink-0 w-32">
                  <div className="aspect-square rounded-xl mb-2 bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <span className="text-2xl">{style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}</span>
                  </div>
                  <div className="text-sm font-medium truncate">{style.name}</div>
                  <div className="text-xs text-muted-foreground">{style.match}% match</div>
                </div>
              ))}
            </div>
          </>
        )}
        
        {/* Trending Section */}
        <div className="flex items-center justify-between mb-4 mt-4">
          <h2 className="font-bold">Trending Now</h2>
          <button className="text-xs text-accent font-medium">See all</button>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <button className="text-left" onClick={() => navigateTo('hairstyle-results')}>
            <div className="aspect-[3/4] rounded-xl mb-2 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <span className="text-4xl">💇‍♂️</span>
            </div>
            <div className="text-sm font-medium">Modern Quiff</div>
            <div className="text-xs text-muted-foreground">12.5k saves</div>
          </button>
          <button className="text-left" onClick={() => navigateTo('beard-results')}>
            <div className="aspect-[3/4] rounded-xl mb-2 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
              <span className="text-4xl">🧔</span>
            </div>
            <div className="text-sm font-medium">Stubble Beard</div>
            <div className="text-xs text-muted-foreground">8.2k saves</div>
          </button>
        </div>
      </div>
      
      <BottomNav active="home" />
    </div>
  );
};
