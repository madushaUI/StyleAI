import { User, Settings, ChevronRight, Camera, Edit2, Heart, Clock, Star, LogOut, Bell, Lock, HelpCircle, Moon, ArrowLeft, Home, Scissors, Shirt } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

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

const ListItem = ({ icon, title, subtitle, onClick }: { icon: React.ReactNode; title: string; subtitle?: string; onClick?: () => void }) => (
  <button className="w-full flex items-center gap-4 py-3 border-b border-border last:border-0" onClick={onClick}>
    <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
      {icon}
    </div>
    <div className="flex-1 text-left">
      <div className="font-medium text-sm">{title}</div>
      {subtitle && <div className="text-xs text-muted-foreground">{subtitle}</div>}
    </div>
    <ChevronRight size={18} className="text-muted-foreground" />
  </button>
);

export const ProfileScreen = () => {
  const { navigateTo, user, savedStyles, setIsLoggedIn } = useApp();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigateTo('login');
    toast({ title: 'Signed out successfully' });
  };

  return (
    <div className="h-full bg-background flex flex-col relative">
      <div className="px-5 py-4 bg-card border-b border-border flex items-center justify-between">
        <h1 className="text-lg font-bold">Profile</h1>
        <button onClick={() => navigateTo('settings')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Settings size={18} className="text-muted-foreground" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Profile Header */}
        <div className="px-5 py-6 bg-card border-b border-border">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                <User size={32} className="text-muted-foreground" />
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-accent flex items-center justify-center shadow-lg">
                <Camera size={14} className="text-accent-foreground" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold">{user.name}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex items-center gap-1 mt-1">
                <Star size={14} className="text-accent fill-accent" />
                <span className="text-xs font-medium">Premium Member</span>
              </div>
            </div>
            <button className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
              <Edit2 size={18} className="text-muted-foreground" />
            </button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="px-5 py-4 grid grid-cols-3 gap-4 border-b border-border bg-card">
          <div className="text-center">
            <div className="text-2xl font-bold">{savedStyles.length}</div>
            <div className="text-xs text-muted-foreground">Saved Styles</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs text-muted-foreground">Try-Ons</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">8</div>
            <div className="text-xs text-muted-foreground">Collections</div>
          </div>
        </div>
        
        {/* Menu Items */}
        <div className="px-5 pt-4">
          <div className="bg-card rounded-2xl p-4 border border-border">
            <ListItem icon={<User size={18} />} title="My Analysis" subtitle="Face & body data" onClick={() => navigateTo('face-upload')} />
            <ListItem icon={<Heart size={18} />} title="Saved Styles" subtitle={`${savedStyles.length} items`} onClick={() => navigateTo('saved-styles')} />
            <ListItem icon={<Clock size={18} />} title="History" subtitle="Recent try-ons" />
            <ListItem icon={<Star size={18} />} title="Preferences" subtitle="Style preferences" />
          </div>
          
          <div className="bg-card rounded-2xl p-4 border border-border mt-4">
            <ListItem icon={<Settings size={18} />} title="Settings" onClick={() => navigateTo('settings')} />
            <ListItem icon={<HelpCircle size={18} />} title="Help & Support" />
            <button className="w-full flex items-center gap-4 py-3" onClick={handleLogout}>
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground">
                <LogOut size={18} />
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-sm text-destructive">Sign Out</div>
              </div>
            </button>
          </div>
        </div>
      </div>
      
      <BottomNav active="profile" />
    </div>
  );
};

export const SavedStylesScreen = () => {
  const { goBack, navigateTo, savedStyles, setSelectedStyle, toggleSaveStyle } = useApp();

  return (
    <div className="h-full bg-background flex flex-col relative">
      <div className="flex items-center gap-4 px-5 py-4 bg-card border-b border-border">
        <button onClick={goBack} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Saved Styles</h1>
      </div>
      
      {/* Tabs */}
      <div className="px-5 py-3 flex gap-3 overflow-x-auto bg-card border-b border-border">
        {['All', 'Hairstyles', 'Beards', 'Outfits'].map((tab, i) => (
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
      
      {/* Grid */}
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        {savedStyles.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Heart size={48} className="text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No saved styles yet</h3>
            <p className="text-sm text-muted-foreground mb-4">Start exploring and save styles you love!</p>
            <Button onClick={() => navigateTo('home')}>Explore Styles</Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {savedStyles.map((style) => (
              <button
                key={style.id}
                className="relative text-left"
                onClick={() => { setSelectedStyle(style); navigateTo('style-detail'); }}
              >
                <div className="aspect-[3/4] rounded-xl bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                  <span className="text-4xl">
                    {style.category === 'hairstyle' ? '💇' : style.category === 'beard' ? '🧔' : '👔'}
                  </span>
                </div>
                <button
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
                  onClick={(e) => { e.stopPropagation(); toggleSaveStyle(style); }}
                >
                  <Heart size={16} className="text-accent fill-accent" />
                </button>
                <div className="mt-2 font-medium text-sm">{style.name}</div>
                <div className="text-xs text-muted-foreground">{style.match}% match</div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      <BottomNav active="saved" />
    </div>
  );
};

export const SettingsScreen = () => {
  const { goBack, navigateTo, setIsLoggedIn } = useApp();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigateTo('login');
    toast({ title: 'Signed out successfully' });
  };

  return (
    <div className="h-full bg-background flex flex-col">
      <div className="flex items-center gap-4 px-5 py-4 bg-card border-b border-border">
        <button onClick={goBack} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">Settings</h1>
      </div>
      
      <div className="flex-1 overflow-y-auto px-5 pt-4">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Account</h3>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <ListItem icon={<User size={18} />} title="Edit Profile" />
          <ListItem icon={<Lock size={18} />} title="Privacy & Security" />
          <ListItem icon={<Bell size={18} />} title="Notifications" />
        </div>
        
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 mt-6">Preferences</h3>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <ListItem icon={<Moon size={18} />} title="Appearance" subtitle="Light mode" />
          <ListItem icon={<Star size={18} />} title="Style Preferences" />
        </div>
        
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 mt-6">Support</h3>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <ListItem icon={<HelpCircle size={18} />} title="Help Center" />
          <ListItem icon={<Star size={18} />} title="Rate App" />
        </div>
        
        <div className="mt-8 mb-8">
          <Button variant="outline" className="w-full h-12" onClick={handleLogout}>
            <LogOut size={18} className="mr-2" /> Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
};
