import { Heart, Filter, ArrowLeft, Sparkles, Home, Scissors, Shirt, User } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { hairstyles, beardStyles, clothingStyles } from '@/data/mockData';

const BottomNav = ({ active }: { active: string }) => {
  const { navigateTo } = useApp();
  
  const items = [
    { id: 'home', icon: Home, screen: 'home' as const },
    { id: 'hair', icon: Scissors, screen: 'face-upload' as const },
    { id: 'clothes', icon: Shirt, screen: 'body-upload' as const },
    { id: 'saved', icon: Heart, screen: 'saved-styles' as const },
    { id: 'profile', icon: User, screen: 'profile' as const },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-card border-t border-border flex items-center justify-around px-4 pb-4">
      {items.map((item) => (
        <button key={item.id} onClick={() => navigateTo(item.screen)}>
          <item.icon size={22} className={active === item.id ? 'text-accent' : 'text-muted-foreground'} />
        </button>
      ))}
    </div>
  );
};

const HeaderBar = ({ title, onBack }: { title: string; onBack: () => void }) => (
  <div className="flex items-center gap-4 px-5 py-4 bg-card border-b border-border">
    <button onClick={onBack} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
      <ArrowLeft size={20} />
    </button>
    <h1 className="font-bold text-lg">{title}</h1>
  </div>
);

const StyleCard = ({ style, onClick }: { style: any; onClick: () => void }) => {
  const { toggleSaveStyle, isStyleSaved } = useApp();
  const saved = isStyleSaved(style.id);

  return (
    <button className="text-left relative" onClick={onClick}>
      <div className="aspect-[3/4] rounded-xl mb-2 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
        <span className="text-3xl">
          {style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}
        </span>
      </div>
      <button
        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
        onClick={(e) => { e.stopPropagation(); toggleSaveStyle(style); }}
      >
        <Heart size={16} className={saved ? 'text-accent fill-accent' : 'text-muted-foreground'} />
      </button>
      <div className="font-medium text-sm">{style.name}</div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-accent font-medium">{style.match}% match</span>
      </div>
    </button>
  );
};

export const HairstyleResultsScreen = () => {
  const { goBack, navigateTo, setSelectedStyle, user } = useApp();

  return (
    <div className="h-full bg-background flex flex-col relative">
      <HeaderBar title="Hairstyle Recommendations" onBack={goBack} />
      
      {/* Analysis Summary */}
      <div className="px-5 py-4 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
            <span className="text-2xl">👤</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">Your Analysis</span>
              <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.faceAnalysis?.faceShape || 'Oval'} Face</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.faceAnalysis?.skinTone || 'Warm'} Tone</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.faceAnalysis?.hairType || 'Thick'} Hair</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Filter Tabs */}
      <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
        {['All', 'Short', 'Medium', 'Long', 'Trendy'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {/* Results Grid */}
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{hairstyles.length} styles found</span>
          <Filter size={18} className="text-muted-foreground" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {hairstyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              onClick={() => {
                setSelectedStyle(style);
                navigateTo('style-detail');
              }}
            />
          ))}
        </div>
        
        {/* Switch to beard */}
        <button
          className="w-full mt-6 py-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center gap-2"
          onClick={() => navigateTo('beard-results')}
        >
          <span className="text-sm font-medium text-accent">View Beard Recommendations</span>
          <Sparkles size={16} className="text-accent" />
        </button>
      </div>
      
      <BottomNav active="hair" />
    </div>
  );
};

export const BeardResultsScreen = () => {
  const { goBack, navigateTo, setSelectedStyle, user } = useApp();

  return (
    <div className="h-full bg-background flex flex-col relative">
      <HeaderBar title="Beard Recommendations" onBack={goBack} />
      
      <div className="px-5 py-4 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center">
            <span className="text-2xl">🧔</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">Beard Analysis</span>
              <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-muted px-2 py-1 rounded-full">Square Jaw</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">Dense Growth</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
        {['All', 'Stubble', 'Short', 'Full', 'Shaped'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{beardStyles.length} styles found</span>
          <Filter size={18} className="text-muted-foreground" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {beardStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              onClick={() => {
                setSelectedStyle(style);
                navigateTo('style-detail');
              }}
            />
          ))}
        </div>
      </div>
      
      <BottomNav active="hair" />
    </div>
  );
};

export const ClothingResultsScreen = () => {
  const { goBack, navigateTo, setSelectedStyle, user } = useApp();

  return (
    <div className="h-full bg-background flex flex-col relative">
      <HeaderBar title="Clothing Recommendations" onBack={goBack} />
      
      <div className="px-5 py-4 bg-card border-b border-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-20 rounded-xl bg-muted flex items-center justify-center">
            <span className="text-2xl">👔</span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-sm">Body Analysis</span>
              <span className="px-2 py-0.5 bg-accent/20 text-accent text-xs font-medium rounded-full">AI</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.bodyAnalysis?.bodyType || 'Athletic'} Build</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.bodyAnalysis?.height || 'Medium'}</span>
              <span className="text-xs bg-muted px-2 py-1 rounded-full">{user.bodyAnalysis?.skinTone || 'Warm Undertone'}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
        {['Outfits', 'Tops', 'Bottoms', 'Shoes', 'Accessories'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-full text-sm font-medium flex-shrink-0 ${
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{clothingStyles.length} items found</span>
          <Filter size={18} className="text-muted-foreground" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {clothingStyles.map((style) => (
            <StyleCard
              key={style.id}
              style={style}
              onClick={() => {
                setSelectedStyle(style);
                navigateTo('style-detail');
              }}
            />
          ))}
        </div>
      </div>
      
      <BottomNav active="clothes" />
    </div>
  );
};
